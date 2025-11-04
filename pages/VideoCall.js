import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AnimatePresence, motion } from "framer-motion";
import {
    Clock,
    MessageSquare,
    Mic,
    MicOff,
    Monitor,
    MoreVertical,
    PhoneOff,
    Send,
    Settings,
    User,
    Video,
    VideoOff
} from "lucide-react";
import { useState } from "react";

export default function VideoCall() {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { sender: "Sistema", text: "Bem-vindo à sala de atendimento", time: "10:00" }
  ]);
  const [callStatus, setCallStatus] = useState("waiting"); // waiting, connected, ended

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { 
        sender: "Você", 
        text: message, 
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) 
      }]);
      setMessage("");
    }
  };

  const startCall = () => {
    setCallStatus("connected");
  };

  const endCall = () => {
    setCallStatus("ended");
  };

  return (
    <div className="h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-900 border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Atendimento Online</h1>
              <p className="text-sm text-gray-400">Sala de Videoconferência</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-purple-600 text-white border-none px-4 py-2">
              <Clock className="w-4 h-4 mr-2" />
              {callStatus === "connected" ? "Em atendimento" : "Aguardando"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Area */}
        <div className="flex-1 flex flex-col p-6 gap-6">
          {/* Main Video */}
          <Card className="flex-1 bg-gray-900 border-gray-800 overflow-hidden relative">
            <CardContent className="h-full p-0 relative">
              {callStatus === "waiting" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-purple-500/50"
                  >
                    <User className="w-16 h-16 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">Aguardando conexão</h3>
                  <p className="text-gray-400 mb-8">Paciente: Maria Silva Santos</p>
                  <Button
                    onClick={startCall}
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 px-8 py-6 text-lg"
                  >
                    <Video className="w-5 h-5 mr-2" />
                    Iniciar Atendimento
                  </Button>
                </div>
              )}

              {callStatus === "connected" && (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
                  {/* Simulated video background */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center"
                    >
                      <div className="w-48 h-48 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mb-4 shadow-2xl shadow-purple-500/50 mx-auto">
                        <User className="w-24 h-24 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Maria Silva Santos</h3>
                      <Badge className="bg-green-600 text-white border-none mt-2">
                        Conectado
                      </Badge>
                    </motion.div>
                  </div>
                  
                  {/* Participant label */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-white font-medium flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Paciente
                    </p>
                  </div>
                </div>
              )}

              {callStatus === "ended" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-32 h-32 bg-gray-800 rounded-full flex items-center justify-center mb-6"
                  >
                    <PhoneOff className="w-16 h-16 text-gray-400" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">Atendimento Finalizado</h3>
                  <p className="text-gray-400 mb-8">Duração: 45 minutos</p>
                  <Button
                    onClick={() => setCallStatus("waiting")}
                    variant="outline"
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Nova Chamada
                  </Button>
                </div>
              )}

              {/* Self Video (Picture in Picture) */}
              {callStatus === "connected" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute bottom-6 right-6 w-64 h-48 bg-gradient-to-br from-purple-900 to-purple-950 rounded-xl border-2 border-purple-500 overflow-hidden shadow-2xl"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-lg">
                    <p className="text-white text-sm font-medium">Você (Psicólogo)</p>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>

          {/* Controls */}
          {callStatus !== "ended" && (
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsAudioOn(!isAudioOn)}
                className={`w-14 h-14 rounded-full border-2 ${
                  isAudioOn 
                    ? 'border-gray-600 bg-gray-800 hover:bg-gray-700' 
                    : 'border-red-500 bg-red-600 hover:bg-red-700'
                }`}
              >
                {isAudioOn ? (
                  <Mic className="w-6 h-6 text-white" />
                ) : (
                  <MicOff className="w-6 h-6 text-white" />
                )}
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsVideoOn(!isVideoOn)}
                className={`w-14 h-14 rounded-full border-2 ${
                  isVideoOn 
                    ? 'border-gray-600 bg-gray-800 hover:bg-gray-700' 
                    : 'border-red-500 bg-red-600 hover:bg-red-700'
                }`}
              >
                {isVideoOn ? (
                  <Video className="w-6 h-6 text-white" />
                ) : (
                  <VideoOff className="w-6 h-6 text-white" />
                )}
              </Button>

              {callStatus === "connected" && (
                <Button
                  size="lg"
                  onClick={endCall}
                  className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 border-2 border-red-500"
                >
                  <PhoneOff className="w-6 h-6 text-white" />
                </Button>
              )}

              <Button
                variant="outline"
                size="lg"
                className="w-14 h-14 rounded-full border-2 border-gray-600 bg-gray-800 hover:bg-gray-700"
              >
                <Monitor className="w-6 h-6 text-white" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowChat(!showChat)}
                className={`w-14 h-14 rounded-full border-2 ${
                  showChat
                    ? 'border-purple-500 bg-purple-600 hover:bg-purple-700'
                    : 'border-gray-600 bg-gray-800 hover:bg-gray-700'
                }`}
              >
                <MessageSquare className="w-6 h-6 text-white" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-14 h-14 rounded-full border-2 border-gray-600 bg-gray-800 hover:bg-gray-700"
              >
                <Settings className="w-6 h-6 text-white" />
              </Button>
            </div>
          )}
        </div>

        {/* Chat Sidebar */}
        <AnimatePresence>
          {showChat && (
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="w-96 border-l border-gray-800 bg-gray-900 flex flex-col"
            >
              <div className="p-4 border-b border-gray-800">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-purple-500" />
                    Chat da Sessão
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowChat(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${
                      msg.sender === "Você" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        msg.sender === "Você"
                          ? "bg-purple-600 text-white"
                          : msg.sender === "Sistema"
                          ? "bg-gray-800 text-gray-300 border border-gray-700"
                          : "bg-gray-800 text-white"
                      }`}
                    >
                      <p className="text-xs font-medium mb-1 opacity-70">
                        {msg.sender}
                      </p>
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{msg.time}</span>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-800">
                <div className="flex gap-2">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Digite sua mensagem..."
                    className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 focus:border-purple-500"
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-purple-900/50 to-purple-800/50 border-t border-purple-700/50 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-sm text-purple-200">
            🔒 Conexão segura e criptografada • Compatível com Meet e Zoom
          </p>
          <Badge variant="outline" className="border-purple-400 text-purple-200">
            Protótipo de Demonstração
          </Badge>
        </div>
      </div>
    </div>
  );
}