import { useStore } from '../../app/store';
import { ActButton } from '../../components/ActButton';
import { PageFooter } from '../../components/PageFooter';
import { planPages } from '../../data/planPages';

export function PlanPage() {
  const { ui } = useStore();
  const [name, what, items, link] = planPages[ui.page];
  return (
    <>
      <h1 className="h17">{name}</h1>
      <section className="plan7">
        <div className="planh7">
          <span className="p7 pl">Plan only · not built</span>
          <span className="dw-s">The brief asks for one flow done well, so only "Who needs help" is built.</span>
        </div>
        <h2>What we plan to put here</h2>
        <p>{what}</p>
        <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
        <h3>How it links to "Who needs help"</h3>
        <p>{link}</p>
        <p className="dw-s">Our assumption: this plan is not checked with a real teacher.</p>
        <div className="dw-btns"><ActButton act="list" className="b7">Go to Who needs help</ActButton></div>
      </section>
      <PageFooter />
    </>
  );
}
