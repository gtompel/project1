"use client"

import { useState, useCallback } from "react"
import { ArrowLeft, Award, ListChecks, Repeat, Settings, Trophy } from "lucide-react"
import { Button } from "@gto/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@gto/components/ui/tabs"
import { ProtectedRoute } from "@gto/components/auth/protected-route"
import { TestTypesManager } from "@gto/components/admin/test-types-manager"
import { LevelsManager } from "@gto/components/admin/levels-manager"
import { SportTitlesManager } from "@gto/components/admin/sport-titles-manager"
import { TextMappingsManager } from "@gto/components/admin/text-mappings-manager"
import {
  getTestTypes,
  saveTestType,
  deleteTestType,
  getLevels,
  saveLevel,
  deleteLevel,
  getSportTitles,
  saveSportTitle,
  deleteSportTitle,
  getTextMappings,
  saveTextMapping,
  deleteTextMapping,
} from "@gto/lib/storage"
import type { TestType, Level, SportTitle, TextToNumberMapping } from "@gto/lib/types"
import type { TestTypeFormData, LevelFormData, SportTitleFormData, TextToNumberMappingFormData } from "@gto/lib/validation"
import { useRouter } from "next/navigation"

function AdminPageContent() {
  const router = useRouter()
  // Данные читаются из localStorage при инициализации состояния (без effect)
  const [testTypes, setTestTypes] = useState<TestType[]>(() => getTestTypes())
  const [levels, setLevels] = useState<Level[]>(() => getLevels())
  const [sportTitles, setSportTitles] = useState<SportTitle[]>(() => getSportTitles())
  const [textMappings, setTextMappings] = useState<TextToNumberMapping[]>(() => getTextMappings())

  const loadData = useCallback(() => {
    setTestTypes(getTestTypes())
    setLevels(getLevels())
    setSportTitles(getSportTitles())
    setTextMappings(getTextMappings())
  }, [])

  const handleSaveTestType = (data: TestTypeFormData, id?: string) => {
    const type: TestType = {
      id: id || crypto.randomUUID(),
      ...data,
      createdAt: id
        ? testTypes.find((t) => t.id === id)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    }
    saveTestType(type)
    loadData()
  }

  const handleDeleteTestType = (id: string) => {
    deleteTestType(id)
    loadData()
  }

  const handleSaveLevel = (data: LevelFormData, id?: string) => {
    const level: Level = {
      id: id || crypto.randomUUID(),
      ...data,
      createdAt: id ? levels.find((l) => l.id === id)?.createdAt || new Date().toISOString() : new Date().toISOString(),
    }
    saveLevel(level)
    loadData()
  }

  const handleDeleteLevel = (id: string) => {
    deleteLevel(id)
    loadData()
  }

  const handleSaveSportTitle = (data: SportTitleFormData, id?: string) => {
    const title: SportTitle = {
      id: id || crypto.randomUUID(),
      ...data,
      createdAt: id
        ? sportTitles.find((t) => t.id === id)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    }
    saveSportTitle(title)
    loadData()
  }

  const handleDeleteSportTitle = (id: string) => {
    deleteSportTitle(id)
    loadData()
  }

  const handleSaveTextMapping = (data: TextToNumberMappingFormData, id?: string) => {
    const mapping: TextToNumberMapping = {
      id: id || crypto.randomUUID(),
      ...data,
      createdAt: id
        ? textMappings.find((m) => m.id === id)?.createdAt || new Date().toISOString()
        : new Date().toISOString(),
    }
    saveTextMapping(mapping)
    loadData()
  }

  const handleDeleteTextMapping = (id: string) => {
    deleteTextMapping(id)
    loadData()
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-r from-[#050f24]/95 via-[#102852]/90 to-[#c7422f]/80 backdrop-blur shadow-lg shadow-black/30">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center gap-3 md:gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/demo/gto")}
              className="shrink-0 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Назад</span>
            </Button>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f1c166] to-[#d6a03a] text-[#050f24] shadow-lg shadow-[#d6a03a]/30">
              <Settings className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h1 className="text-lg md:text-2xl font-semibold text-white truncate">Настройки справочников</h1>
              <p className="text-xs md:text-sm text-white/60 hidden sm:block">
                Управление справочными данными системы
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 md:px-4 py-4 md:py-8">
        <Tabs defaultValue="test-types" className="space-y-4 md:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto gap-2 rounded-2xl border border-white/10 bg-white/5 p-1.5">
            <TabsTrigger
              value="test-types"
              className="gap-2 rounded-xl px-2 py-2.5 text-xs sm:text-sm text-white/70 data-[state=active]:bg-[#d6a03a] data-[state=active]:text-[#050f24]"
            >
              <ListChecks className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Виды испытаний</span>
              <span className="sm:hidden">Виды</span>
            </TabsTrigger>
            <TabsTrigger
              value="levels"
              className="gap-2 rounded-xl px-2 py-2.5 text-xs sm:text-sm text-white/70 data-[state=active]:bg-[#d6a03a] data-[state=active]:text-[#050f24]"
            >
              <Award className="h-4 w-4 shrink-0" />
              Уровни
            </TabsTrigger>
            <TabsTrigger
              value="sport-titles"
              className="gap-2 rounded-xl px-2 py-2.5 text-xs sm:text-sm text-white/70 data-[state=active]:bg-[#d6a03a] data-[state=active]:text-[#050f24]"
            >
              <Trophy className="h-4 w-4 shrink-0" />
              Звания
            </TabsTrigger>
            <TabsTrigger
              value="text-mappings"
              className="gap-2 rounded-xl px-2 py-2.5 text-xs sm:text-sm text-white/70 data-[state=active]:bg-[#d6a03a] data-[state=active]:text-[#050f24]"
            >
              <Repeat className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Маппинг</span>
              <span className="sm:hidden">Мапп.</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="test-types">
            <TestTypesManager testTypes={testTypes} onSave={handleSaveTestType} onDelete={handleDeleteTestType} />
          </TabsContent>

          <TabsContent value="levels">
            <LevelsManager levels={levels} onSave={handleSaveLevel} onDelete={handleDeleteLevel} />
          </TabsContent>

          <TabsContent value="sport-titles">
            <SportTitlesManager
              sportTitles={sportTitles}
              onSave={handleSaveSportTitle}
              onDelete={handleDeleteSportTitle}
            />
          </TabsContent>

          <TabsContent value="text-mappings">
            <TextMappingsManager
              mappings={textMappings}
              onSave={handleSaveTextMapping}
              onDelete={handleDeleteTextMapping}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default function AdminPage() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminPageContent />
    </ProtectedRoute>
  )
}
