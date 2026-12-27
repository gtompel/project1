export default function Footer() {
  return (
    <footer className="w-full border-t">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-3 py-3 text-xs text-muted-foreground sm:grid-cols-2 md:grid-cols-4 md:px-6">
        <div>
          <div className="font-semibold text-foreground mb-1">HR Система</div>
          <div>Сосновый Бор, Россия</div>
        </div>
        <div>
          <div>korolev.yv@niti.ru</div>
          <div>58-00</div>
        </div>
        <div>
          <div>Версия: 1.0.0</div>
          <div>Статус: <span className="text-green-600">Онлайн</span></div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t px-3 py-2 text-[10px] text-muted-foreground sm:flex-row sm:justify-between md:px-6">
        <div>© 2025 HR Система. Все права защищены.</div>
        <div className="flex flex-wrap gap-2">
          <a href="#" className="hover:underline">Политика конфиденциальности</a>
          <span>•</span>
          <a href="#" className="hover:underline">Условия использования</a>
        </div>
      </div>
    </footer>
  )
}
