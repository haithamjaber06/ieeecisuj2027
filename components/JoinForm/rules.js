// The rules for the join form's answers. Google can't tell our page when it refuses an answer,
// so everything is checked here before it's sent.

export const YEARS = ["First year", "Second year", "Third year", "Fourth year", "Fifth year or later", "Graduate student"];
export const NO_SKILL = "Not yet, here to learn";

const UNIVERSITY = "ju.edu.jo";
const DIGITS = { "٠": 0, "١": 1, "٢": 2, "٣": 3, "٤": 4, "٥": 5, "٦": 6, "٧": 7, "٨": 8, "٩": 9 };

// Turns "0791234567", "+962 79 123 4567" or "٠٧٩١٢٣٤٥٦٧" into "962 79 123 4567".
// Returns "" if it isn't a phone number. The spaces stop Google Sheets from treating it as a
// number, which would drop zeros.
export function cleanPhone(text) {
  const typed = text.replace(/[٠-٩]/g, (d) => DIGITS[d]).replace(/[\s().-]/g, "");
  const jordan = typed.match(/^(?:\+?962|00962)?0?(7[789])(\d{3})(\d{4})$/);
  if (jordan) return `962 ${jordan[1]} ${jordan[2]} ${jordan[3]}`;
  const abroad = typed.match(/^(?:\+|00)([1-9]\d{7,14})$/);
  if (abroad && !abroad[1].startsWith("962")) return abroad[1].replace(/(\d{3})(?=\d)/g, "$1 ");
  return "";
}

// Each rule returns what to fix, or nothing if the answer is fine.
const RULES = {
  name: (v) => (v.split(/\s+/).length < 2 || v.length < 5) && "Please write your first and last name.",
  email: (v) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Please write your full email, like abc0123456@ju.edu.jo.";
    const domain = v.toLowerCase().split("@")[1];
    return domain !== UNIVERSITY && !domain.endsWith(`.${UNIVERSITY}`) && `Please use your university email. It ends in @${UNIVERSITY}.`;
  },
  phone: (v) => !cleanPhone(v) && "Please check the number. It should look like 079 123 4567.",
  major: (v) => v.length < 2 && "Please write your major.",
  year: (v) => !v && "Please choose your year.",
  team: (v) => !v && "Please choose a team. “Not sure yet” is fine too.",
  why: (v) => v.length < 10 && "Please tell us a little more. One sentence is enough.",
  skill: (v, answers) => answers.hasSkill === "yes" && v.length < 2 && "Tell us your skill, or choose “Not yet”.",
};

export const checkAnswer = (name, answers) => RULES[name]?.(answers[name] ?? "", answers) || "";

// Returns only the answers that need fixing: { email: "Please use…" }
export function checkAll(answers) {
  const problems = Object.keys(RULES).map((name) => [name, checkAnswer(name, answers)]);
  return Object.fromEntries(problems.filter(([, problem]) => problem));
}
