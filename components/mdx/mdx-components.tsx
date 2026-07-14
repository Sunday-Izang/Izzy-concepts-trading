import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Callout } from "./Callout";
import { KeyTakeaways } from "./KeyTakeaways";
import { CandlestickDiagram } from "./CandlestickDiagram";
import { RiskRewardVisualiser } from "./RiskRewardVisualiser";
import { SessionClock } from "./SessionClock";

/**
 * Components available inside every lesson MDX file.
 * Tables are wrapped for horizontal scrolling on small screens.
 */
export const mdxComponents: MDXComponents = {
  Callout,
  KeyTakeaways,
  CandlestickDiagram,
  RiskRewardVisualiser,
  SessionClock,
  table: (props) => (
    <div className="table-wrap">
      <table {...props} />
    </div>
  ),
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} rel="noopener noreferrer" {...props} />
    ),
};
