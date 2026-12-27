import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Input } from "@hr/components/ui/input"
import { Label } from "@hr/components/ui/label"
import { Switch } from "@hr/components/ui/switch"
import { Textarea } from "@hr/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@hr/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@hr/components/ui/tabs"
import { Badge } from "@hr/components/ui/badge"
import { Settings, Users, Bell, Shield, Database, Mail, Globe, Palette, Save, RefreshCw } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="max-w-9xl mx-auto px-2 sm:px-4 lg:px-6">
      {/* Заголовок */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Настройки системы</h1>
          <p className="text-muted-foreground mt-2">Конфигурация и управление HR системой</p>
        </div>
        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          <Save className="mr-2 h-4 w-4" />
          Сохранить изменения
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1">
          <TabsTrigger value="general">Общие</TabsTrigger>
          <TabsTrigger value="users">Пользователи</TabsTrigger>
          <TabsTrigger value="notifications">Уведомления</TabsTrigger>
          <TabsTrigger value="security">Безопасность</TabsTrigger>
          <TabsTrigger value="integrations">Интеграции</TabsTrigger>
          <TabsTrigger value="appearance">Внешний вид</TabsTrigger>
        </TabsList>

        {/* Общие настройки */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="mr-2 h-5 w-5" />
                Основные настройки
              </CardTitle>
              <CardDescription>Базовая конфигурация системы управления персоналом</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="company-name">Название компании</Label>
                  <Input id="company-name" defaultValue="ООО 'Инновационные решения'" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-code">Код компании</Label>
                  <Input id="company-code" defaultValue="INNOV001" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company-address">Адрес компании</Label>
                <Textarea id="company-address" defaultValue="г. Москва, ул. Тверская, д. 1, офис 100" rows={3} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="work-hours">Рабочие часы</Label>
                  <Select defaultValue="9-18">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9-18">9:00 - 18:00</SelectItem>
                      <SelectItem value="8-17">8:00 - 17:00</SelectItem>
                      <SelectItem value="10-19">10:00 - 19:00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Часовой пояс</Label>
                  <Select defaultValue="msk">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="msk">Москва (UTC+3)</SelectItem>
                      <SelectItem value="spb">Санкт-Петербург (UTC+3)</SelectItem>
                      <SelectItem value="nsk">Новосибирск (UTC+7)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Настройки отпусков</CardTitle>
              <CardDescription>Конфигурация системы управления отпусками</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="annual-leave">Дней отпуска в году</Label>
                  <Input id="annual-leave" type="number" defaultValue="28" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sick-leave">Дней больничного</Label>
                  <Input id="sick-leave" type="number" defaultValue="14" />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="auto-approve" />
                <Label htmlFor="auto-approve">Автоматическое одобрение отпусков до 3 дней</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Пользователи */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Управление пользователями
              </CardTitle>
              <CardDescription>Настройки ролей и доступа пользователей</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="min-w-0">
                    <h4 className="font-medium">Администратор</h4>
                    <p className="text-sm text-muted-foreground">Полный доступ ко всем функциям</p>
                  </div>
                  <Badge className="shrink-0">3 пользователя</Badge>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="min-w-0">
                    <h4 className="font-medium">HR Менеджер</h4>
                    <p className="text-sm text-muted-foreground">Управление персоналом и отчеты</p>
                  </div>
                  <Badge className="shrink-0">5 пользователей</Badge>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="min-w-0">
                    <h4 className="font-medium">Руководитель</h4>
                    <p className="text-sm text-muted-foreground">Управление командой и задачами</p>
                  </div>
                  <Badge className="shrink-0">8 пользователей</Badge>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="min-w-0">
                    <h4 className="font-medium">Сотрудник</h4>
                    <p className="text-sm text-muted-foreground">Базовый доступ к личным данным</p>
                  </div>
                  <Badge className="shrink-0">45 пользователей</Badge>
                </div>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <Users className="mr-2 h-4 w-4" />
                Управление ролями
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Уведомления */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="mr-2 h-5 w-5" />
                Настройки уведомлений
              </CardTitle>
              <CardDescription>Конфигурация системы уведомлений</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="email-notifications">Email уведомления</Label>
                    <p className="text-sm text-muted-foreground">Отправка уведомлений на email</p>
                  </div>
                  <Switch id="email-notifications" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="leave-notifications">Уведомления об отпусках</Label>
                    <p className="text-sm text-muted-foreground">Уведомления о заявках на отпуск</p>
                  </div>
                  <Switch id="leave-notifications" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="task-notifications">Уведомления о задачах</Label>
                    <p className="text-sm text-muted-foreground">Уведомления о новых задачах</p>
                  </div>
                  <Switch id="task-notifications" defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="birthday-notifications">Дни рождения</Label>
                    <p className="text-sm text-muted-foreground">Напоминания о днях рождения сотрудников</p>
                  </div>
                  <Switch id="birthday-notifications" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Безопасность */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-5 w-5" />
                Настройки безопасности
              </CardTitle>
              <CardDescription>Конфигурация безопасности и доступа</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="session-timeout">Время сессии (минуты)</Label>
                  <Input id="session-timeout" type="number" defaultValue="60" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-length">Минимальная длина пароля</Label>
                  <Input id="password-length" type="number" defaultValue="8" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="two-factor">Двухфакторная аутентификация</Label>
                    <p className="text-sm text-muted-foreground">Обязательная 2FA для всех пользователей</p>
                  </div>
                  <Switch id="two-factor" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="audit-log">Журнал аудита</Label>
                    <p className="text-sm text-muted-foreground">Ведение журнала всех действий</p>
                  </div>
                  <Switch id="audit-log" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Интеграции */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="mr-2 h-5 w-5" />
                Внешние интеграции
              </CardTitle>
              <CardDescription>Настройка интеграций с внешними системами</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-8 w-8 shrink-0 text-blue-500" />
                    <div className="min-w-0">
                      <h4 className="font-medium">Email сервис</h4>
                      <p className="text-sm text-muted-foreground">SMTP настройки для отправки писем</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0 bg-green-50 text-green-700">
                    Подключено
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Globe className="h-8 w-8 shrink-0 text-purple-500" />
                    <div className="min-w-0">
                      <h4 className="font-medium">Active Directory</h4>
                      <p className="text-sm text-muted-foreground">Синхронизация пользователей</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0 bg-yellow-50 text-yellow-700">
                    Настройка
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Database className="h-8 w-8 shrink-0 text-green-500" />
                    <div className="min-w-0">
                      <h4 className="font-medium">1С Зарплата</h4>
                      <p className="text-sm text-muted-foreground">Интеграция с системой расчета зарплат</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0 bg-gray-50 text-gray-700">
                    Не подключено
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Внешний вид */}
        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Palette className="mr-2 h-5 w-5" />
                Настройки внешнего вида
              </CardTitle>
              <CardDescription>Персонализация интерфейса системы</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme">Цветовая тема</Label>
                  <Select defaultValue="light">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Светлая</SelectItem>
                      <SelectItem value="dark">Темная</SelectItem>
                      <SelectItem value="auto">Автоматическая</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Язык интерфейса</Label>
                  <Select defaultValue="ru">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ru">Русский</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date-format">Формат даты</Label>
                  <Select defaultValue="dd.mm.yyyy">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd.mm.yyyy">ДД.ММ.ГГГГ</SelectItem>
                      <SelectItem value="mm/dd/yyyy">ММ/ДД/ГГГГ</SelectItem>
                      <SelectItem value="yyyy-mm-dd">ГГГГ-ММ-ДД</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button variant="outline" className="w-full bg-transparent">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Сбросить к настройкам по умолчанию
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
