function Evil() {
  return Array.from({ length: 1000 }).map((_, i) => (
    <p key={i}>👀</p>
  ));
}

export default Evil;