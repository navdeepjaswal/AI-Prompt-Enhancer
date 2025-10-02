"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, RotateCcw } from "lucide-react"

const promptExamples = [
  {
    before: "Help me make a college project on LLMs.",
    after:
      `Assist me in creating a comprehensive college project focused on Large Language Models (LLMs).\nPlease provide: \n1) A detailed project outline with key sections, \n2) Essential topics to cover including architecture, training methods, and applications, \n3) Recommended academic resources and recent research papers, \n4) A realistic timeline for completion over 8-12 weeks. Structure the response with clear bullet points and numbered lists, keeping the total response under 1000 words for easy reference.`,
  },
  {
    before: "Write me a business plan.",
    after:
      "Create a comprehensive business plan template that includes: \n1) Executive summary with key value propositions, \n2) Market analysis with target demographics and competitive landscape, \n3) Financial projections for the first 3 years including revenue streams and cost structure, \n4) Marketing and sales strategy with specific tactics, \n5) Operational plan and organizational structure. Format each section with clear headings, bullet points for key details, and include placeholder text where industry-specific information should be added. Limit to 2000 words maximum.",
  },
  {
    before: "Explain quantum computing.",
    after:
      "Provide a comprehensive explanation of quantum computing that covers: \n1) Basic principles including qubits, superposition, and entanglement in simple terms, \n2) How quantum computers differ from classical computers with specific examples, \n3) Current real-world applications and potential future uses, \n4) Major challenges and limitations facing the technology, \n5) Key companies and recent breakthroughs in the field. Structure the response for someone with basic technical knowledge, using analogies where helpful, and organize with clear headings and bullet points. Target 800-1000 words.",
  },
]

export function PromptDemo() {
  const [currentExample, setCurrentExample] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showAfter, setShowAfter] = useState(false)

  const nextExample = () => {
    setCurrentExample((prev) => (prev + 1) % promptExamples.length)
    setShowAfter(false)
  }

  const toggleTransformation = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setShowAfter(!showAfter)
      setIsAnimating(false)
    }, 300)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (!showAfter) {
        toggleTransformation()
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [showAfter])

  const currentPrompt = promptExamples[currentExample]

  return (
    <div className="space-y-6">
      <div className="flex justify-center space-x-4 mb-8">
        <Button
          variant={!showAfter ? "default" : "outline"}
          size="sm"
          className={!showAfter ? "bg-destructive" : ""}
          onClick={toggleTransformation}
        >
          Before Enhancement
        </Button>
        <Button
          variant={showAfter ? "default" : "outline"}
          size="sm"
          className={showAfter ? "bg-primary hover:bg-primary" : ""}
          onClick={toggleTransformation}
        >
          After Enhancement
        </Button>
      </div>

      <Card className="max-w-4xl mx-auto bg-card/50 border-border/50">
        <CardContent className="p-8">
          <div
            className={`transition-all duration-300 ${isAnimating ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
          >
            {!showAfter ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  <span>Original Prompt</span>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground">{currentPrompt.before}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Enhanced Prompt</span>
                </div>
                <p className="text-lg leading-relaxed whitespace-pre-line">{currentPrompt.after}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center space-x-4">
        <Button
          onClick={toggleTransformation}
          variant="outline"
          className="border-primary/20 hover:bg-primary/10 bg-transparent"
        >
          {showAfter ? (
            <>
              <RotateCcw className="w-4 h-4 mr-2" />
              Show Original
            </>
          ) : (
            <>
              <ArrowRight className="w-4 h-4 mr-2" />
              Enhance Prompt
            </>
          )}
        </Button>
        <Button onClick={nextExample} variant="ghost">
          Next Example
        </Button>
      </div>

      <div className="flex justify-center space-x-2">
        {promptExamples.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentExample(index)}
            className={`w-2 h-2 rounded-full transition-colors ${index === currentExample ? "bg-primary" : "bg-muted"}`}
          />
        ))}
      </div>
    </div>
  )
}
