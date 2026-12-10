import react from '../assets/tech/react.svg'
import javascript from '../assets/tech/javascript.svg'
import git from '../assets/tech/git.svg'
import github from '../assets/tech/github.svg'
import figma from '../assets/tech/figma.svg'
import android from '../assets/tech/android.svg'
const logos: Record<string,string> = {'React Native':react, React:react, 'JavaScript (ES6+)':javascript, Git:git, GitHub:github, Figma:figma, 'Android Studio':android}
const marks: Record<string,string> = {TypeScript:'TS',Expo:'▲',Flutter:'F',Firebase:'FB','Gemini API':'✦','REST APIs':'API','Google Mobile Ads':'Ads','VS Code':'⌘'}
export default function SkillMark({name}:{name:string}) { return logos[name] ? <img className="v3-skill-mark" src={logos[name]} alt="" width="22" height="22" loading="lazy"/> : <span className="v3-skill-mark v3-letter" aria-hidden="true">{marks[name] || name.slice(0,2)}</span> }
