export const dynamic = "force-dynamic"

export default function Page() {
  return (
    <main className="screen">
      <section className="card">
        <p className="code">503 Service Unavailable</p>
        <h1>If you can read this, it’s time to panic.</h1>
        <p>
          The server behind unixteletype.xyz is currently down, overloaded, or
          undergoing maintenance. This is usually temporary.
        </p>
        <span className="cursor">█</span>
      </section>
    </main>
  )
}