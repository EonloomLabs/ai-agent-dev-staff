import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Compare, Dialog, Figure, PromptCard, Spectrum, Turn } from './course';
import {
  ComputerUseTable,
  HostedModelTable,
  ModelsAsOf,
  OpenWeightTable,
  ServingTable,
} from './models';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Step,
    Steps,
    Tab,
    Tabs,
    Compare,
    ComputerUseTable,
    Dialog,
    Figure,
    HostedModelTable,
    ModelsAsOf,
    OpenWeightTable,
    PromptCard,
    ServingTable,
    Spectrum,
    Turn,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
