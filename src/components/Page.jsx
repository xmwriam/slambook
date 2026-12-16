export default function Page({ side, children }) {
  return <section className={`page page--${side}`}>{children}</section>
}
