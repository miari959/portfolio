import { CaseStudy, CaseStudySection, caseStudyMetadata } from "@/components/CaseStudy";
import { FlowDiagram } from "@/components/FlowDiagram";

export const metadata = caseStudyMetadata("qutime");

const facts = [
  {
    label: "Role",
    value: "Model design and implementation, data preprocessing, training and testing",
  },
  {
    label: "Project",
    value: "Industry project at Universität Rostock with the healthcare start-up QuTime",
  },
  { label: "Data", value: "Real scheduling data from University Medical Centre Rostock" },
  { label: "Team", value: "Four students" },
  { label: "When", value: "Winter semester 2023/24" },
  { label: "Built with", value: "Python, PyTorch, pandas, NumPy, Docker and Poetry" },
];

const pipeline = [
  { text: "The hospital’s real data: staff wishes, shift types and the planners’ rosters" },
  {
    title: "Preprocessing",
    text: "cleaning, gap filling, encoding and augmentation into PyTorch tensors",
    dark: true,
  },
  { title: "Neural network", text: "PyTorch, trained on the planners’ rosters", dark: true },
  { title: "Roster for one month", text: "a shift for every nurse on every day, as a spreadsheet" },
  { title: "Rule check", text: "working hours, rest periods, vacation days and shift rotation" },
];

export default function QutimeCaseStudy() {
  return (
    <CaseStudy
      slug="qutime"
      facts={facts}
      intro="In a team of four students working with the healthcare start-up QuTime, I designed and implemented the neural network that creates monthly hospital shift plans from staff wishes: the data preprocessing, the PyTorch model in two versions, and its training and testing. Trained on a year of real rosters from University Medical Centre Rostock, the first version matched 78% of the shifts that the human planners had assigned in test months it had not seen."
    >
      <CaseStudySection id="problem" title="The problem">
        <p>
          Hospitals have to staff every shift around the clock, and planners spend a great deal of
          time building rosters by hand. Every plan has to respect rules such as at least 11 hours
          of rest between shifts and no more than 11 working days in a row, and its shifts should
          rotate forward from early to late to night. At the same time, staff request the shifts
          and days off they want.
        </p>
        <p>
          QuTime is developing software that creates these rosters automatically from the wishes
          staff enter online. Its goal for our project was an AI system whose plans follow its
          rules, always honour important wishes and requested days off, and fulfil at least 70% of
          all other wishes. Our data came from University Medical Centre Rostock: the real wishes
          and rosters of its nurses and doctors, provided through QuTime.
        </p>
        <p>
          A review of 16 published approaches found none that handled both QuTime’s rules and
          individual wishes, so I designed a different approach: a model that learns how the human
          planners work from the rosters they had already made.
        </p>
      </CaseStudySection>

      <CaseStudySection id="built" title="What I built">
        <p>
          I designed the concepts for the model and the data preprocessing, and I implemented both
          completely, together with the training and testing process. I also set up the team’s
          development environment with Docker, including GPU support, and Poetry.
        </p>

        <h3>Data preprocessing</h3>
        <p>
          QuTime provided the hospital’s data as CSV files of six kinds: shift wishes, shift types,
          staff groups, staff with their monthly working hours, public holidays and the planners’
          real rosters, which served as the training labels. My preprocessing turns them into
          training data for each staff group; the models were trained for the 40 nurses:
        </p>
        <ul>
          <li>It cleans and sorts the wishes and rosters and removes test accounts.</li>
          <li>
            It fills the gaps. A day with a roster entry but no wish marks the nurse as flexible,
            and a wish without a roster entry, for example from someone who had left, is marked as
            irrelevant.
          </li>
          <li>
            It adds calendar features, public holidays and each shift’s duration based on the
            nurse’s monthly working hours.
          </li>
          <li>It encodes names, shifts and flags as numbers and pads every month to 31 days.</li>
          <li>
            It augments the data: it creates extra training months by reshuffling which nurse holds
            which wishes and shifts, and for the first model version it marks 15% of the nurses in
            each month as flexible, so that the model meets that case more often.
          </li>
          <li>It saves the result as PyTorch tensors.</li>
        </ul>

        <h3>The model</h3>
        <p>
          The model is a feed-forward neural network in PyTorch. I tested three designs: the plan
          for the whole team for one week, the plan for the whole team for one month, and the
          plan for one nurse for a month while the model sees the wishes of all the others. The
          third was the most accurate.
        </p>
        <ul>
          <li>
            Embedding layers turn the wish codes into vectors. One branch processes the nurse’s own
            wishes, important flags and on-call status, and a larger branch processes those of the
            other 39 nurses. Their outputs are combined with the nurse’s monthly hours and the
            month’s public holidays.
          </li>
          <li>
            The model predicts a shift for each of the 31 days. It trains with a cross-entropy loss
            for every day and the Adam optimizer, on separate training, validation and test sets.
          </li>
          <li>
            Version 1 adds a time branch that converts the predicted shifts into hours worked, so
            training also penalises plans that miss the nurse’s monthly target.
          </li>
          <li>
            Version 2 passes flexible days through unchanged, so that a separate module can assign
            them later.
          </li>
        </ul>
        <FlowDiagram
          steps={pipeline}
          caption="From staff wishes to a finished roster. The highlighted steps are the ones I designed and built."
        />

        <h3>Beyond the code</h3>
        <p>
          I set up the structure of the final report, drew its system and model diagrams and
          revised all its chapters. I gave the intermediate presentation, presented the model in
          the final presentation and oversaw the content and design of the other parts. My
          teammates did most of the literature review and the writing, and built the scripts that
          format and check the generated plans.
        </p>
        <p>
          Throughout the project, we met the QuTime team every two weeks. They provided the
          hospital’s data and the planning rules, and we reported every step and result back to
          them.
        </p>
      </CaseStudySection>

      <CaseStudySection id="hardest" title="The hardest part">
        <p>
          The hardest part was that the planners’ rules were never written into the data. A roster
          shows the result of a planner’s decisions, not the rules behind them, and it was hard to
          tell how strictly the planners had followed those rules. Building each rule into the
          network as its own branch could have forced the model to work against its own training
          labels, and only operations with computable gradients can take part in training. So the
          model had to infer the rules from the rosters. I made one rule explicit: the time branch
          of version 1, which teaches the model to meet the monthly working hours.
        </p>
        <p>
          Flexible staff were the hardest case. A nurse without a wish leaves every decision to the
          model, and version 1 lost accuracy mainly there, especially when someone was flexible for
          a whole month. Tests with every wish set to flexible confirmed it. That led to version 2,
          which passes flexible days through so that a separate module can assign them later.
        </p>
      </CaseStudySection>

      <CaseStudySection id="result" title="The result">
        <p>
          The evaluation measured accuracy as the share of a nurse’s days on which the model chose
          the same shift as the human planner, averaged over five test months:
        </p>
        <ul>
          <li>Version 1: 77.87%</li>
          <li>Version 2: 98.86%</li>
        </ul>
        <p>
          The second figure flatters version 2. A large share of the wishes in the data are
          flexible, and version 2 passes them through unchanged, which raises its accuracy
          automatically. The 77.87% of version 1 is the more meaningful measure of what the model
          learned.
        </p>
        <p>
          With the team’s scripts, the trained model turns a month of wishes from a CSV file into a
          complete roster in a spreadsheet, and a rule-based evaluator checks it for working hours,
          rest periods, vacation days and shift rotation.
        </p>
      </CaseStudySection>

      <CaseStudySection id="learned" title="What I learned">
        <p>
          A model learns the habits in its training data, not the rules behind them. Version 1
          reproduced most of the planners’ decisions but struggled whenever it had to decide on its
          own, which showed that it had understood the rules only in part. Next time, I would build
          the rules in from the start. Our report proposed three ways: the rules as additional
          training objectives in separate branches, a second model on top of version 2 that
          assigns the remaining flexible staff, and reinforcement learning that rewards a plan for
          the rules it meets and the wishes it fulfils.
        </p>
        <p>
          I also learned to read a metric against how it is computed. The near-perfect score of
          version 2 would have been easy to present, but explaining why the lower score of version
          1 was the more meaningful one mattered more.
        </p>
      </CaseStudySection>
    </CaseStudy>
  );
}