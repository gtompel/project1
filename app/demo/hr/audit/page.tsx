import { AuditLogViewer } from "@hr/components/audit-log-viewer"

export default function AuditPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-1 py-4 sm:px-2 sm:py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">Журнал аудита</h1>
        <p className="text-muted-foreground mt-2">Мониторинг активности пользователей и системных событий</p>
      </div>

      <AuditLogViewer />
    </div>
  )
}
