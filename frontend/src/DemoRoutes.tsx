import GlassWorkspaceDemo from './components/ui/demo'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { screens } from './routes/screens'

function Directory() {
  return (
    <main className="mx-auto max-w-6xl p-lg">
      <h1 className="text-headline-lg">AidNexus screens</h1>
      <p className="mt-sm">Interactive demo with sample data. Use fictional details only.</p>
      {Array.from(new Set(screens.map((screen) => screen.group)))
        .sort()
        .map((group) => (
          <section key={group} className="mt-lg">
            <h2 className="mb-sm text-title-lg capitalize">{group}</h2>
            <div className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
              {screens
                .filter((screen) => screen.group === group)
                .map(({ path, title }) => (
                  <Link
                    key={path}
                    to={path}
                    className="rounded-md border border-border-hairline bg-light-surface p-md text-label-md text-light-primary hover:underline"
                  >
                    {title}
                  </Link>
                ))}
            </div>
          </section>
        ))}
    </main>
  )
}

export default function DemoRoutes() {
  return (
    <Routes>
      <Route path="/glass" element={<GlassWorkspaceDemo />} />
      <Route path="/screens" element={<Directory />} />
      {screens.map(({ path, Page }) => (
        <Route key={path} path={path} element={<Page />} />
      ))}
      <Route path="*" element={<Navigate replace to="/welcome" />} />
    </Routes>
  )
}
