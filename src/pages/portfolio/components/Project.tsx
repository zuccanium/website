import type { PropsWithChildren, ReactNode } from "react";

interface Props extends PropsWithChildren {
  name: string;
  id: string;
  visual: ReactNode;
  description: ReactNode;
  flipped?: boolean;
}

function Project({ name, id, visual, description, flipped }: Props) {
  return (
    <div className="my-8" id={id} style={{ scrollMarginTop: "6em" }}>
      <h2>{name}</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className={`${flipped ? "md:order-2" : ""}`}>
          {visual}
        </div>
        <div className={`${flipped ? "md:order-1" : ""}`}>
          {description}
        </div>
      </div>
    </div>
  );
}

export default Project;