import type { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  name: string;
  id?: string;
}

function Project({ name, id, children }: Props) {
  return (
    <div className="my-8" id={id} style={{ scrollMarginTop: "6em" }}>
      <h2>{name}</h2>
      {children}
    </div>
  );
}

export default Project;