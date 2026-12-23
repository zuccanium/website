import type { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  name: string;
}

function Category({ name, children }: Props) {
  return (
    <section className="my-5">
      <h1>{name}</h1>
      {children}
    </section>
  )
}

export default Category;