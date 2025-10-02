"use client";

import {
  NetworkIcon,
  ImageIcon,
  MapIcon,
  PenToolIcon,
  ScanTextIcon,
  SparklesIcon,
  SendIcon,
  UserIcon,
  BotIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export const Component = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Simulate API call to fake endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I am AI",
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleBadgeClick = (prompt: string) => {
    setInputValue(prompt);
    textareaRef.current?.focus();
  };
  return (
    <Card className="flex h-full min-h-[600px] sm:min-h-[700px] lg:min-h-[800px] w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[480px] flex-col gap-4 sm:gap-6 p-4 sm:p-6 shadow-lg border-0 bg-gradient-to-br from-background to-muted/20">
      <div className="flex flex-row items-center justify-between p-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="size-8 hover:bg-muted/50 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              className="size-4 text-muted-foreground"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 5a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M4 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0M4 19a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0m7 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0"
              />
            </svg>
          </Button>
          <Button variant="ghost" size="icon" className="size-8 hover:bg-muted/50 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M18 6l-12 12" />
              <path d="M6 6l12 12" />
            </svg>
          </Button>
        </div>
      </div>
      <CardContent className="flex flex-1 flex-col p-0 overflow-hidden">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center space-y-6 sm:space-y-8 p-4 sm:p-6 flex-1">
          <svg
            fill="none"
            height="48"
            viewBox="0 0 48 48"
            width="48"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
          >
            <filter
              id="a"
              colorInterpolationFilters="sRGB"
              filterUnits="userSpaceOnUse"
              height="54"
              width="48"
              x="0"
              y="-3"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                in="SourceGraphic"
                in2="BackgroundImageFix"
                mode="normal"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                result="hardAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              />
              <feOffset dy="-3" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite
                in2="hardAlpha"
                k2="-1"
                k3="1"
                operator="arithmetic"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"
              />
              <feBlend
                in2="shape"
                mode="normal"
                result="effect1_innerShadow_3051_46851"
              />
              <feColorMatrix
                in="SourceAlpha"
                result="hardAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              />
              <feOffset dy="3" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite
                in2="hardAlpha"
                k2="-1"
                k3="1"
                operator="arithmetic"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.1 0"
              />
              <feBlend
                in2="effect1_innerShadow_3051_46851"
                mode="normal"
                result="effect2_innerShadow_3051_46851"
              />
              <feColorMatrix
                in="SourceAlpha"
                result="hardAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              />
              <feMorphology
                in="SourceAlpha"
                operator="erode"
                radius="1"
                result="effect3_innerShadow_3051_46851"
              />
              <feOffset />
              <feComposite
                in2="hardAlpha"
                k2="-1"
                k3="1"
                operator="arithmetic"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.24 0"
              />
              <feBlend
                in2="effect2_innerShadow_3051_46851"
                mode="normal"
                result="effect3_innerShadow_3051_46851"
              />
            </filter>
            <filter
              id="b"
              colorInterpolationFilters="sRGB"
              filterUnits="userSpaceOnUse"
              height="42"
              width="42"
              x="3"
              y="5.25"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                result="hardAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              />
              <feMorphology
                in="SourceAlpha"
                operator="erode"
                radius="1.5"
                result="effect1_dropShadow_3051_46851"
              />
              <feOffset dy="2.25" />
              <feGaussianBlur stdDeviation="2.25" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.141176 0 0 0 0 0.141176 0 0 0 0 0.141176 0 0 0 0.1 0"
              />
              <feBlend
                in2="BackgroundImageFix"
                mode="normal"
                result="effect1_dropShadow_3051_46851"
              />
              <feBlend
                in="SourceGraphic"
                in2="effect1_dropShadow_3051_46851"
                mode="normal"
                result="shape"
              />
            </filter>
            <linearGradient
              id="c"
              gradientUnits="userSpaceOnUse"
              x1="24"
              x2="26"
              y1=".000001"
              y2="48"
            >
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#fff" stopOpacity=".12" />
            </linearGradient>
            <linearGradient
              id="d"
              gradientUnits="userSpaceOnUse"
              x1="24"
              x2="24"
              y1="6"
              y2="42"
            >
              <stop offset="0" stopColor="#fff" stopOpacity=".8" />
              <stop offset="1" stopColor="#fff" stopOpacity=".5" />
            </linearGradient>
            <linearGradient
              id="e"
              gradientUnits="userSpaceOnUse"
              x1="24"
              x2="24"
              y1="0"
              y2="48"
            >
              <stop offset="0" stopColor="#fff" stopOpacity=".12" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="f">
              <rect height="48" rx="12" width="48" />
            </clipPath>
            <g filter="url(#a)">
              <g clipPath="url(#f)">
                <rect fill="#0A0D12" height="48" rx="12" width="48" />
                <path d="m0 0h48v48h-48z" fill="url(#c)" />
                <g filter="url(#b)">
                  <path
                    clipRule="evenodd"
                    d="m6 24c11.4411 0 18-6.5589 18-18 0 11.4411 6.5589 18 18 18-11.4411 0-18 6.5589-18 18 0-11.4411-6.5589-18-18-18z"
                    fill="url(#d)"
                    fillRule="evenodd"
                  />
                </g>
              </g>
              <rect
                height="46"
                rx="11"
                stroke="url(#e)"
                strokeWidth="2"
                width="46"
                x="1"
                y="1"
              />
            </g>
          </svg>
            <div className="flex flex-col space-y-3 text-center">
              <div className="flex flex-col space-y-1">
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
                  Hi Robert! 👋
                </h2>
                <h3 className="text-base sm:text-lg font-medium tracking-[-0.006em] bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Welcome back! How can I help?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground px-2 leading-relaxed">
                I'm here to help you tackle your tasks. Choose from the prompts
                below or just tell me what you need!
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Badge
                variant="secondary"
                className="h-8 sm:h-9 cursor-pointer gap-2 px-3 sm:px-4 text-xs sm:text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 hover:shadow-md border border-blue-200/50 bg-blue-50/50 hover:bg-blue-100/50 text-blue-700"
                onClick={() => handleBadgeClick("Create an image for me")}
              >
                <ImageIcon aria-hidden="true" className="size-3.5 sm:size-4" />
                <span className="hidden sm:inline">Create image</span>
                <span className="sm:hidden">Image</span>
              </Badge>
              <Badge
                variant="secondary"
                className="h-8 sm:h-9 cursor-pointer gap-2 px-3 sm:px-4 text-xs sm:text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 hover:shadow-md border border-orange-200/50 bg-orange-50/50 hover:bg-orange-100/50 text-orange-700"
                onClick={() => handleBadgeClick("Analyze this data for me")}
              >
                <NetworkIcon aria-hidden="true" className="size-3.5 sm:size-4" />
                <span className="hidden sm:inline">Analyze data</span>
                <span className="sm:hidden">Data</span>
              </Badge>
              <Badge
                variant="secondary"
                className="h-8 sm:h-9 cursor-pointer gap-2 px-3 sm:px-4 text-xs sm:text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 hover:shadow-md border border-green-200/50 bg-green-50/50 hover:bg-green-100/50 text-green-700"
                onClick={() => handleBadgeClick("Make a plan for me")}
              >
                <MapIcon aria-hidden="true" className="size-3.5 sm:size-4" />
                <span className="hidden sm:inline">Make a plan</span>
                <span className="sm:hidden">Plan</span>
              </Badge>
              <Badge
                variant="secondary"
                className="h-8 sm:h-9 cursor-pointer gap-2 px-3 sm:px-4 text-xs sm:text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 hover:shadow-md border border-pink-200/50 bg-pink-50/50 hover:bg-pink-100/50 text-pink-700"
                onClick={() => handleBadgeClick("Summarize this text")}
              >
                <ScanTextIcon aria-hidden="true" className="size-3.5 sm:size-4" />
                <span className="hidden sm:inline">Summarize text</span>
                <span className="sm:hidden">Summary</span>
              </Badge>
              <Badge
                variant="secondary"
                className="h-8 sm:h-9 cursor-pointer gap-2 px-3 sm:px-4 text-xs sm:text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 hover:shadow-md border border-yellow-200/50 bg-yellow-50/50 hover:bg-yellow-100/50 text-yellow-700"
                onClick={() => handleBadgeClick("Help me write something")}
              >
                <PenToolIcon aria-hidden="true" className="size-3.5 sm:size-4" />
                <span className="hidden sm:inline">Help me write</span>
                <span className="sm:hidden">Write</span>
              </Badge>
              <Badge
                variant="secondary"
                className="h-8 sm:h-9 cursor-pointer gap-2 px-3 sm:px-4 text-xs sm:text-sm font-medium rounded-full hover:scale-105 transition-all duration-200 hover:shadow-md border border-purple-200/50 bg-purple-50/50 hover:bg-purple-100/50 text-purple-700"
                onClick={() => handleBadgeClick("Show me more options")}
              >
                <SparklesIcon aria-hidden="true" className="size-3.5 sm:size-4" />
                <span className="hidden sm:inline">More</span>
                <span className="sm:hidden">More</span>
              </Badge>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 p-4 max-h-[400px] sm:max-h-[500px] scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                } animate-in slide-in-from-bottom-2 duration-300`}
              >
                {message.sender === "ai" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border border-primary/20">
                    <BotIcon className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                    message.sender === "user"
                      ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground"
                      : "bg-gradient-to-br from-muted to-muted/80 text-foreground border border-border/50"
                  }`}
                >
                  {message.content}
                </div>
                {message.sender === "user" && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center border border-secondary/20">
                    <UserIcon className="w-4 h-4 text-secondary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 justify-start animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border border-primary/20">
                  <BotIcon className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-gradient-to-br from-muted to-muted/80 text-foreground rounded-2xl px-4 py-3 text-sm shadow-sm border border-border/50">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                    <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
        <div className="mt-auto space-y-3">
          {/* Model Selector - ย้ายขึ้นมาด้านบน */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium">Model:</span>
              <Select defaultValue="gpt-4">
                <SelectTrigger className="h-7 bg-muted/50 hover:bg-muted/70 text-xs w-[90px] sm:w-[110px] rounded-full border-0 shadow-none transition-colors">
                  <SelectValue placeholder="Model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem className="text-xs" value="gpt-4">
                    GPT-4
                  </SelectItem>
                  <SelectItem className="text-xs" value="gpt-3.5">
                    GPT-3.5
                  </SelectItem>
                  <SelectItem className="text-xs" value="gpt-3.5-turbo">
                    GPT-3.5 Turbo
                  </SelectItem>
                  <SelectItem className="text-xs" value="gpt-3.5-turbo-16k">
                    GPT-3.5 Turbo 16k
                  </SelectItem>
                  <SelectItem className="text-xs" value="gpt-4-32k">
                    GPT-4 32k
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Button className="h-7 w-7 p-0 rounded-full hover:bg-muted/50 transition-colors" variant="ghost" size="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  className="size-3.5 text-muted-foreground"
                >
                  <path
                    fill="currentColor"
                    d="M6.17 6.309a5.317 5.317 0 0 1 7.522 0a5.326 5.326 0 0 1 0 7.529l-1.43 1.43a.75.75 0 0 0 1.06 1.061l1.43-1.431a6.826 6.826 0 0 0 0-9.65a6.817 6.817 0 0 0-9.644 0l-2.86 2.864A6.826 6.826 0 0 0 6.69 19.749a.75.75 0 1 0 .083-1.498a5.326 5.326 0 0 1-3.465-9.08z"
                  />
                  <path
                    fill="currentColor"
                    d="M17.31 4.251a.75.75 0 0 0-.083 1.498a5.326 5.326 0 0 1 3.465 9.08L17.83 17.69a5.317 5.317 0 0 1-7.523 0a5.326 5.326 0 0 1 0-7.528l1.43-1.432a.75.75 0 0 0-1.06-1.06l-1.43 1.431a6.826 6.826 0 0 0 0 9.65a6.817 6.817 0 0 0 9.644 0l2.86-2.864A6.826 6.826 0 0 0 17.31 4.251"
                  />
                </svg>
              </Button>
              <Button className="h-7 w-7 p-0 rounded-full hover:bg-muted/50 transition-colors" variant="ghost" size="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  className="size-3.5 text-muted-foreground"
                >
                  <g fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path
                      strokeLinecap="round"
                      d="M13.294 7.17L12 12l-1.294 4.83"
                    />
                    <path d="M2 12c0-4.714 0-7.071 1.464-8.536C4.93 2 7.286 2 12 2s7.071 0 8.535 1.464C22 4.93 22 7.286 22 12s0 7.071-1.465 8.535C19.072 22 16.714 22 12 22s-7.071 0-8.536-1.465C2 19.072 2 16.714 2 12Z" />
                  </g>
                </svg>
              </Button>
            </div>
          </div>

          {/* Input Section - ปรับให้เรียบง่าย */}
          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything... (Press Enter to send)"
              className="bg-muted/30 hover:bg-muted/40 focus:bg-muted/50 min-h-[80px] sm:min-h-[90px] resize-none border-2 border-border/40 hover:border-border/70 focus:border-primary/70 focus-visible:border-primary rounded-2xl py-4 px-4 pr-14 shadow-none text-sm placeholder:text-muted-foreground/60 focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-0 transition-all duration-200"
              disabled={isLoading}
            />
            <Button
              onClick={sendMessage}
              disabled={!inputValue.trim() || isLoading}
              className="absolute right-3 bottom-3 h-8 w-8 p-0 rounded-full bg-primary hover:bg-primary/90 shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              size="icon"
            >
              <SendIcon className="size-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};