function Evil() {
  return (
    <main className="overflow-y-scroll">
      {
        Array.from({ length: 1000 }).map((_, i) => (
          <p key={i}>👀</p>
        ))
      }
    </main>
  );
}

export default Evil;