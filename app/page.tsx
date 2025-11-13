"use client"

import React, { useState, useCallback, useRef } from "react"
import { FileText, Download, Upload, Copy, Calendar, Clock, Menu, Settings, Users, Grid3x3, ListTodo, ClipboardList, FileStack, Trash2, Undo, Redo, CopyIcon, Sparkles, File, FileType, FileCode, Clipboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"

export default function Home() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)
  const [leftWidth, setLeftWidth] = useState(480) // Initial width of second column
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Download dialog state
  const [fileFormat, setFileFormat] = useState("txt")
  const [mp3Mp4Enabled, setMp3Mp4Enabled] = useState(false)
  const [splitOption, setSplitOption] = useState("paragraphs")
  const [paragraphSlider, setParagraphSlider] = useState([1])
  const [timestampsEnabled, setTimestampsEnabled] = useState(false)
  const [speakerLabelsEnabled, setSpeakerLabelsEnabled] = useState(false)

  // Mouse event handlers for resizing
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    const startX = e.clientX
    const startWidth = leftWidth
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!containerRef.current) return
      
      const deltaX = moveEvent.clientX - startX
      const newWidth = startWidth + deltaX
      
      // Set constraints: min 300px, max 60% of available width
      const containerRect = containerRef.current.getBoundingClientRect()
      const availableWidth = containerRect.width - 64 // sidebar width
      const minWidth = 300
      const maxWidth = availableWidth * 0.6
      
      const constrainedWidth = Math.min(Math.max(newWidth, minWidth), maxWidth)
      setLeftWidth(constrainedWidth)
    }
    
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      setIsDragging(false)
    }
    
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    setIsDragging(true)
  }, [leftWidth])

  // Handler functions for transcript actions
  const handleCopyTranscript = (index: number) => {
    const item = transcriptData[index]
    const textToCopy = `[${item.time}] ${item.speaker}: ${item.text}`
    navigator.clipboard.writeText(textToCopy)
    console.log('Copied:', textToCopy)
  }

  const handleDeleteTranscript = (index: number) => {
    console.log('Delete transcript at index:', index)
    // Add delete logic here
  }

  const transcriptData = [
    { time: "00:00:00", speaker: "Speaker 1", text: "Hello, everyone." },
    { time: "00:00:01", speaker: "Speaker 1", text: "Today, let's talk about one of the most transformative periods in history, the Industrial Revolution." },
    { time: "00:00:07", speaker: "Speaker 1", text: "This era, which began in the 18th century in Britain, changed the world in ways we still feel today." },
    { time: "00:00:14", speaker: "Speaker 1", text: "Before industrialization, most people worked in agriculture or small scale crafts." },
    { time: "00:00:19", speaker: "Speaker 1", text: "But with the invention of machines like the steam engine, spinning jenny, and mechanical looms, industries boomed." },
    { time: "00:00:26", speaker: "Speaker 1", text: "Factories replaced small workshops, cities grew rapidly, and a new working class emerged.", highlighted: true },
    { time: "00:00:33", speaker: "Speaker 1", text: "But while the revolution brought economic growth and technological progress, it also introduced harsh working conditions, child labor, and environmental pollution." },
    { time: "00:00:42", speaker: "Speaker 1", text: "Over time, workers demanded better rights, leading to the labor movements we see today." },
    { time: "00:00:48", speaker: "Speaker 1", text: "The Industrial Revolution laid the foundation for the modern world, shaping everything from our transportation to the way we work." },
    { time: "00:00:58", speaker: "Speaker 1", text: "Imagine how different our lives would be if this period had never happened." },
  ]

  return (
    <div ref={containerRef} className="flex h-screen bg-background">
      {/* Sidebar - Keep as is */}
      <aside className="w-16 border-r border-border flex flex-col items-center py-4 gap-6">
        <Button variant="ghost" size="icon" className="text-blue-500">
          <FileText className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <Redo className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <Grid3x3 className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <ClipboardList className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <Users className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <ListTodo className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <FileStack className="h-5 w-5" />
        </Button>
      </aside>

      {/* Second Column - Resizable */}
      <div className="flex flex-col h-full border-r border-border p-4" style={{ width: leftWidth }}>
        <div className="pb-4 border-b border-border -mx-4 px-4">
          <Tabs defaultValue="summary" className="w-full">
            <TabsList className="w-full">
              <TabsTrigger value="ai-chat" className="flex-1">AI Chat</TabsTrigger>
              <TabsTrigger value="summary" className="flex-1">Summary</TabsTrigger>
              <TabsTrigger value="insights" className="flex-1">Insights</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex items-center justify-between gap-2 py-2 border-b border-border -mx-4 px-4">
          <div className="flex items-center justify-start gap-0">
              <Button variant="ghost" size="sm">
                <CopyIcon className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Undo className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Redo className="h-4 w-4" />
              </Button>
            </div>
          <div className="flex items-center justify-center gap-2 text-xs text-blue-500 mb-3">
              <Button variant="ghost" size="sm" className="text-blue-500 hover:text-blue-600">
                <Sparkles className="h-4 w-4 mr-1" />
                Template Library
              </Button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto -mx-4 px-4">
          <div className="mb-4">
            

            <Textarea
              placeholder="Write something, or press 'space' for AI, '/' for commands..."
              className="min-h-[120px] resize-none"
            />
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-3">Get started with a template</h3>
              <Card className="p-4 border-2 border-blue-500/20 hover:border-blue-500/40 cursor-pointer transition-colors">
                <h4 className="font-medium mb-2">Basic Summary</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Summary</li>
                  <li>• Topics</li>
                  <li>• Key Actions and Responsibilities</li>
                </ul>
              </Card>
              <Button variant="link" className="text-sm text-blue-500 mt-2 px-0">
                See All Templates &rsaquo;
              </Button>
            </div>
          </div>
        </div>
      </div>

       {/* Custom Resizer Handle */}
       <div 
         className={`relative w-1 bg-border hover:bg-accent transition-colors cursor-col-resize ${isDragging ? 'bg-accent' : ''}`}
         onMouseDown={handleMouseDown}
         style={{ minHeight: '100vh' }}
       >
       </div>

      {/* Third Column - Takes remaining space */}
      <div className="flex-1 flex flex-col h-full p-4">
        <header className="border-b border-border py-3 flex items-center justify-between -mx-4 px-4">
          <div>
            <h1 className="text-xl font-semibold">Sample Transcript</h1>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1 text-xs">
                <Calendar className="h-6 w-4" />
                19/10/2025, 00:38:45
              </span>
              <span className="flex items-center gap-1 text-xs">
                <Clock className="h-4 w-4" />
                1:00
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto -mx-4 px-4">
          <Table>
            <TableBody>
              {transcriptData.map((item, index) => (
                <TableRow
                  key={index}
                  className={`group relative cursor-default transition-colors select-none hover:bg-muted/50 border-0`}
                  onMouseEnter={() => setHoveredRow(index)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* Action Icons - Positioned at top border */}
                  <div className={`absolute top-0 right-4 flex items-center gap-1 z-10 transition-opacity ${
                    hoveredRow === index ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 hover:bg-blue-500/10"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCopyTranscript(index)
                      }}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 hover:bg-red-500/10 text-red-500"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteTranscript(index)
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Column 1: Timestamp + Speaker Icon + Speaker Name */}
                  <TableCell className="w-56 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono text-blue-500 min-w-[60px]">
                        {item.time}
                      </span>
                      <Avatar className="h-5 w-5 bg-amber-700 flex-shrink-0">
                        <AvatarFallback className="bg-amber-700 text-white text-[10px]">
                          S
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{item.speaker}</span>
                    </div>
                  </TableCell>

                  {/* Column 2: Message */}
                  <TableCell className="px-3 py-1.5">
                    <p className="text-sm leading-relaxed">{item.text}</p>
                  </TableCell>

                  {/* Column 3: Empty space for action icons */}
                  <TableCell className="w-20 px-3 py-3">
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="border-t border-border py-4 flex justify-end -mx-4 px-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Download</DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* File Format Selection */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">File Format</Label>
                  <ToggleGroup
                    type="single"
                    value={fileFormat}
                    onValueChange={(value) => value && setFileFormat(value)}
                    className="grid grid-cols-3 gap-4"
                  >
                    <ToggleGroupItem value="pdf" aria-label="PDF" className="flex flex-col items-center gap-2 h-auto py-3">
                      <FileText size={16} />
                      <span className="text-xs">PDF</span>
                    </ToggleGroupItem>
                    <ToggleGroupItem value="doc" aria-label="DOC" className="flex flex-col items-center gap-2 h-auto py-3">
                      <File size={16} />
                      <span className="text-xs">DOC</span>
                    </ToggleGroupItem>
                    <ToggleGroupItem value="txt" aria-label="TXT" className="flex flex-col items-center gap-2 h-auto py-3">
                      <FileType size={16} />
                      <span className="text-xs">TXT</span>
                    </ToggleGroupItem>
                    <ToggleGroupItem value="srt" aria-label="SRT" className="flex flex-col items-center gap-2 h-auto py-3">
                      <FileCode size={16} />
                      <span className="text-xs">SRT</span>
                    </ToggleGroupItem>
                    <ToggleGroupItem value="csv" aria-label="CSV" className="flex flex-col items-center gap-2 h-auto py-3">
                      <FileText size={16} />
                      <span className="text-xs">CSV</span>
                    </ToggleGroupItem>
                    <ToggleGroupItem value="clipboard" aria-label="Clipboard" className="flex flex-col items-center gap-2 h-auto py-3">
                      <Clipboard size={16} />
                      <span className="text-xs">Clipboard</span>
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                {/* MP3/MP4 Toggle */}
                <div className="flex items-center justify-between">
                  <Label htmlFor="mp3-toggle" className="text-sm font-medium">
                    Download MP3/MP4
                  </Label>
                  <Switch
                    id="mp3-toggle"
                    checked={mp3Mp4Enabled}
                    onCheckedChange={setMp3Mp4Enabled}
                  />
                </div>

                <Separator />

                {/* Split Options */}
                <div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Split Options: Choose how you want the text to be divided.
                  </p>
                  <RadioGroup
                    value={splitOption}
                    onValueChange={setSplitOption}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="single" id="r1" />
                      <Label
                        htmlFor="r1"
                        className={`flex-1 p-3 rounded-md border cursor-pointer transition-colors ${
                          splitOption === "single"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        Don&apos;t Split (Single Paragraph)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="speaker" id="r2" />
                      <Label
                        htmlFor="r2"
                        className={`flex-1 p-3 rounded-md border cursor-pointer transition-colors ${
                          splitOption === "speaker"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        Split by Speaker Names
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="paragraphs" id="r3" />
                      <Label
                        htmlFor="r3"
                        className={`flex-1 p-3 rounded-md border cursor-pointer transition-colors ${
                          splitOption === "paragraphs"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        Split by Paragraphs
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Paragraph Slider */}
                {splitOption === "paragraphs" && (
                  <div>
                    <Label className="text-sm font-medium mb-4 block">
                      Paragraphs per Section: {paragraphSlider[0]}
                    </Label>
                    <Slider
                      value={paragraphSlider}
                      onValueChange={setParagraphSlider}
                      min={1}
                      max={8}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>1</span>
                      <span>2</span>
                      <span>4</span>
                      <span>8</span>
                    </div>
                  </div>
                )}

                <Separator />

                {/* Timestamps & Speaker Labels Toggles */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="timestamps-toggle" className="text-sm font-medium">
                      Timestamps
                    </Label>
                    <Switch
                      id="timestamps-toggle"
                      checked={timestampsEnabled}
                      onCheckedChange={setTimestampsEnabled}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="speaker-labels-toggle" className="text-sm font-medium">
                      Speaker Labels
                    </Label>
                    <Switch
                      id="speaker-labels-toggle"
                      checked={speakerLabelsEnabled}
                      onCheckedChange={setSpeakerLabelsEnabled}
                    />
                  </div>
                </div>
              </div>

              {/* Footer Button */}
              <div className="pt-4">
                <Button
                  type="button"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    console.log("Download with settings:", {
                      fileFormat,
                      mp3Mp4Enabled,
                      splitOption,
                      paragraphSlider: paragraphSlider[0],
                      timestampsEnabled,
                      speakerLabelsEnabled,
                    })
                    // Add download logic here
                  }}
                >
                  Download
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  )
}
