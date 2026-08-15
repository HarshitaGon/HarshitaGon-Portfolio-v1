"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/design-system/Tooltip";

type ProjectDescriptionTooltipProps = {
  description: string;
};

export function ProjectDescriptionTooltip({
  description,
}: ProjectDescriptionTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <p
            tabIndex={0}
            className="mt-2 line-clamp-3 cursor-help break-words font-mono text-xs leading-5 text-muted-foreground sm:line-clamp-2 dark:text-muted-foreground"
            aria-label={description}
          />
        }
      >
        {description}
      </TooltipTrigger>
      <TooltipContent
        side="top"
        align="start"
        className="max-w-80 whitespace-normal text-left leading-5"
      >
        {description}
      </TooltipContent>
    </Tooltip>
  );
}
