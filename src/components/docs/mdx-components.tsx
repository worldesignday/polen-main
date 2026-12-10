import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ColorScales } from "./color-scales";
import { SemanticTable } from "./semantic-table";
import { ContrastChecker } from "./contrast-checker";
import { TypeSpecimen } from "./type-specimen";
import { SpacingScale } from "./spacing-scale";
import { RadiusScale } from "./radius-scale";
import { MdxPre } from "./mdx-pre";
import { ElevationScale } from "./elevation-scale";
import { TokenTable } from "./token-table";
import { DocTabs, DocTab } from "./doc-tabs";
import { ComponentStatusTable } from "./component-status";
import { Anatomy } from "./anatomy";
import { DoDont, Do, Dont } from "./do-dont";
import { TokenUsage, FigmaProps, KeyboardTable, Callout } from "./spec-tables";
import { Example } from "./example";
import { Template } from "./template";
import { Playground } from "./playground";
import { Install } from "./install";
import { CodeConnectTable } from "./code-connect-table";
import { PropsTable } from "./props-table";
import { EasingVisualizer } from "./easing-visualizer";
import { DurationScale } from "./duration-scale";
import { IconGallery } from "./icon-gallery";
import { Pending, AccessNote, ZonaGris, Downloads, Figure, FigureGrid } from "./layer-blocks";
import { Showcase } from "@/components/site/showcase";

function heading(
  Tag: "h1" | "h2" | "h3" | "h4",
  className: string,
) {
  return function Heading({ id, children, ...props }: ComponentProps<typeof Tag>) {
    return (
      <Tag id={id} className={`group scroll-mt-20 ${className}`} {...props}>
        {id ? (
          <a href={`#${id}`} className="no-underline">
            {children}
            <span
              aria-hidden
              className="ml-2 text-fg-subtle opacity-0 transition-opacity group-hover:opacity-100"
            >
              #
            </span>
          </a>
        ) : (
          children
        )}
      </Tag>
    );
  };
}

export const mdxComponents: MDXComponents = {
  ColorScales,
  SemanticTable,
  ContrastChecker,
  TypeSpecimen,
  SpacingScale,
  RadiusScale,
  ElevationScale,
  TokenTable,
  ComponentStatusTable,
  DocTabs,
  DocTab,
  Anatomy,
  DoDont,
  Do,
  Dont,
  TokenUsage,
  FigmaProps,
  KeyboardTable,
  Callout,
  Example,
  Template,
  Playground,
  Install,
  CodeConnectTable,
  PropsTable,
  EasingVisualizer,
  DurationScale,
  IconGallery,
  Pending,
  AccessNote,
  ZonaGris,
  Downloads,
  Figure,
  FigureGrid,
  Showcase,
  h1: heading("h1", "mt-2 text-heading-xs font-medium tracking-tight text-fg"),
  h2: heading("h2", "mt-12 border-b border-border pb-2 text-xl font-medium text-fg"),
  h3: heading("h3", "mt-8 text-lg font-medium text-fg"),
  h4: heading("h4", "mt-6 text-md font-medium text-fg"),
  p: (props) => <p className="mt-4 leading-7 text-fg-muted" {...props} />,
  a: ({ href = "", ...props }: { href?: string; children?: ReactNode }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <Link
        href={href}
        className="font-medium text-primary underline decoration-primary-border underline-offset-4 transition-colors hover:text-primary-hover"
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      />
    );
  },
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-fg-muted marker:text-fg-subtle" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-fg-muted marker:text-fg-subtle" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-4 border-l-2 border-primary-border bg-primary-subtle/50 py-2 pl-4 pr-3 text-fg-muted [&>p]:mt-0"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-fg"
      {...props}
    />
  ),
  pre: MdxPre,
  table: (props) => (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="border-b border-border px-3 py-2 text-left font-medium text-fg" {...props} />
  ),
  td: (props) => (
    <td className="border-b border-border px-3 py-2 text-fg-muted" {...props} />
  ),
  hr: () => <hr className="my-8 border-border" />,
  strong: (props) => <strong className="font-medium text-fg" {...props} />,
};
