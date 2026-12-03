import { profile } from '../data.js'

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <figure className="about-photo" data-reveal>
        <img src={profile.aboutPhoto} alt="Rorisang Thakholi seated in front of a wooden wall" loading="lazy" />
      </figure>
      <div className="about-copy">
        <h2 id="about-h" data-reveal>I build software to make things clearer for the people who use them.</h2>
        <p data-reveal>
          I’m a software engineering student from Lesotho, studying for a BSc in Software Engineering
          with Multimedia at Limkokwing University of Creative Technology. The degree sits between code
          and design, and that is where I like to work.
        </p>
        <p data-reveal>
          My projects so far cover a church, a skincare brand, a farmers’ marketplace and a career
          guidance platform. Each one began with a simple question: who is this for, and what do they need to do?
        </p>
        <p data-reveal>
          I work in a team as readily as alone, and I’m learning how to plan, build and ship. I’m early in the
          journey, and I’m aiming to grow into an engineer who builds useful technology for Lesotho and beyond.
        </p>
      </div>
    </section>
  )
}
