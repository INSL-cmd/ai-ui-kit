"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Plus, Settings, Sparkles, User, Moon, Sun, Send } from "lucide-react";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false); // Nuevo estado para la animación
  const messagesEndRef = useRef<HTMLDivElement>(null); // Referencia para el auto-scroll
  
  const [messages, setMessages] = useState([
    { role: "ai", content: "¡El modo oscuro ya está aquí! Y ahora este chat es completamente interactivo. Escribe algo abajo y presiona Enter. 🚀" }
  ]);

  // Efecto para hacer scroll hacia abajo cada vez que hay un nuevo mensaje o la IA está escribiendo
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Agregamos el mensaje del usuario
    setMessages((prev) => [...prev, { role: "user", content: inputValue }]);
    setInputValue(""); 
    setIsTyping(true); // ¡Activamos la animación de que la IA está pensando!

    // Simulamos que la IA tarda 2 segundos en responder
    setTimeout(() => {
      setIsTyping(false); // Apagamos la animación
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "¡Guau! Esa animación de 'escribiendo...' le da un toque súper profesional. El auto-scroll también está funcionando. Tu UI Kit está quedando de nivel experto." }
      ]);
    }, 2000);
  };

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="flex h-screen w-full bg-white dark:bg-zinc-950 font-sans transition-colors duration-500 text-zinc-900 dark:text-zinc-100">
        
        {/* BARRA LATERAL */}
        <aside className="hidden w-72 flex-col border-r border-zinc-200 bg-zinc-50/50 p-4 md:flex dark:border-zinc-800 dark:bg-zinc-900/50">
          <Button className="w-full justify-start gap-2 rounded-xl bg-white border shadow-sm text-zinc-900 hover:bg-zinc-50 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900 dark:border-zinc-800" size="lg">
            <Plus className="h-4 w-4" />
            Nuevo Chat
          </Button>

          <div className="mt-8 flex-1">
            <h3 className="mb-2 px-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase">Hoy</h3>
            <ScrollArea className="h-[300px]">
              <div className="flex flex-col gap-1">
                <Button variant="ghost" className="w-full justify-start gap-3 font-normal text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
                  <MessageSquare className="h-4 w-4" />
                  Plan de Marketing 2026
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-3 font-normal text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
                  <MessageSquare className="h-4 w-4" />
                  Ideas para UI Kit
                </Button>
              </div>
            </ScrollArea>
          </div>

          <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <Button 
              variant="ghost" 
              className="w-full justify-start gap-3 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              onClick={() => setIsDarkMode(!isDarkMode)}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {isDarkMode ? "Modo Claro" : "Modo Oscuro"}
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              <Settings className="h-4 w-4" />
              Configuración
            </Button>
          </div>
        </aside>

        {/* ÁREA PRINCIPAL */}
        <main className="flex flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-zinc-200 px-6 dark:border-zinc-800">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Asistente Principal
            </h2>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">En línea</span>
            </div>
          </header>

          <ScrollArea className="flex-1 p-6 bg-white dark:bg-zinc-950">
            <div className="mx-auto flex max-w-3xl flex-col gap-6">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex w-max max-w-[85%] flex-col gap-2 rounded-2xl p-4 shadow-sm transition-all duration-300 ${
                    msg.role === "user" 
                      ? "bg-zinc-900 text-white self-end rounded-tr-sm dark:bg-zinc-100 dark:text-zinc-900" 
                      : "bg-zinc-100 text-zinc-800 rounded-tl-sm dark:bg-zinc-900 dark:text-zinc-200"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
              
              {/* ANIMACIÓN DE ESCRIBIENDO */}
              {isTyping && (
                <div className="flex w-max max-w-[85%] items-center gap-1.5 rounded-2xl rounded-tl-sm bg-zinc-100 p-4 px-5 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                  <span className="h-2 w-2 rounded-full bg-zinc-400 animate-bounce"></span>
                  <span className="h-2 w-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="h-2 w-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              )}
              
              {/* Ancla invisible para el auto-scroll */}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className="p-6 bg-white dark:bg-zinc-950">
            <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm focus-within:ring-1 focus-within:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:ring-zinc-100">
              <Input 
                className="flex-1 border-0 bg-transparent px-4 shadow-none focus-visible:ring-0 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400" 
                placeholder="Pregúntale a la IA cualquier cosa..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                disabled={isTyping} /* Deshabilita el input mientras la IA "piensa" */
              />
              <Button 
                onClick={handleSendMessage}
                disabled={isTyping}
                className="rounded-xl bg-zinc-900 px-4 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}