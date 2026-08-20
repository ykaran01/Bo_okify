import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { BookSearch, Send } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { getAnswer } from "./service/service"

export const RAG = () => {
  const [messages, setmessages] = useState([])
  const [query, setquery] = useState("")
  const [loading, setLoading] = useState(false)

  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    })
  }, [messages, loading])

  const submit = async () => {
    if (query.trim() === "" || loading) return

    const userQuery = query.trim()

    setmessages((prev) => [
      ...prev,
      {
        role: "user",
        response: userQuery,
      },
    ])

    setquery("")
    setLoading(true)

    try {
      const data = await getAnswer(userQuery)

      setmessages((prev) => [...prev, data])
    } catch (err) {
      console.log(err.message)

      setmessages((prev) => [
        ...prev,
        {
          role: "Ai",
          response: "Sorry, something went wrong. Please try again.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="fixed bottom-6 right-6 z-10 h-12 w-12 rounded-full border border-gray-200 bg-neutral-900 text-white shadow-lg hover:bg-neutral-800 transition">
          <BookSearch size={20} />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        side="top"
        align="end"
        sideOffset={12}
        className="w-80 h-[480px] rounded-2xl border border-gray-200 bg-white shadow-xl flex flex-col p-0 overflow-hidden"
      >
     
        <PopoverHeader className="p-4 border-b border-gray-100 bg-gray-300/50">
          <PopoverTitle className="flex items-center justify-center gap-2 text-base font-bold text-gray-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-900 text-white">
              <BookSearch size={14} />
            </span>
            BOOKIFY AI
          </PopoverTitle>

          <PopoverDescription className="mt-1 text-center text-xs text-gray-500">
            Your assistant for finding and exploring books.
          </PopoverDescription>
        </PopoverHeader>

       
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((item, index) =>
            item.role !== "Ai" ? (
              <div key={index} className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-neutral-900 px-3.5 py-2 text-xs text-white shadow-xs">
                  {item.response}
                </div>
              </div>
            ) : (
              <div key={index} className="flex items-start gap-2">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-white mt-0.5">
                  <BookSearch size={12} />
                </div>

                <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-gray-100 px-3.5 py-2 text-xs text-gray-800">
                  {item.response}
                </div>
              </div>
            )
          )}

          {loading && (
            <div className="flex items-start gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-white mt-0.5">
                <BookSearch size={12} />
              </div>

              <div className="rounded-2xl rounded-tl-sm bg-gray-100 px-3.5 py-2.5">
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="p-3 border-t border-gray-100 bg-white">
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5">
            <input
              type="text"
              value={query}
              onChange={(e) => setquery(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder={
                loading ? "Thinking..." : "Ask Bookify AI..."
              }
              className="flex-1 bg-transparent text-xs text-gray-900 outline-none placeholder:text-gray-400 disabled:opacity-50"
            />

            <button
              onClick={submit}
              disabled={loading || query.trim() === ""}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-900 text-white transition hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={12} />
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}