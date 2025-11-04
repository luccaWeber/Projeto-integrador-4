import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Calendar, Mail, Phone } from "lucide-react";

export default function PatientCard({ patient, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        className="cursor-pointer hover:shadow-xl transition-all duration-300 border-none shadow-lg"
        onClick={onClick}
      >
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/30">
              {patient.full_name?.[0]?.toUpperCase() || 'P'}
            </div>
            <Badge className={`${
              patient.status === 'active' 
                ? 'bg-green-100 text-green-800 border-green-200' 
                : 'bg-gray-100 text-gray-800 border-gray-200'
            } border`}>
              {patient.status === 'active' ? 'Ativo' : 'Inativo'}
            </Badge>
          </div>
          
          <h3 className="font-bold text-lg text-gray-900 mb-3">
            {patient.full_name}
          </h3>
          
          <div className="space-y-2 text-sm">
            {patient.phone && (
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4 text-purple-500" />
                {patient.phone}
              </div>
            )}
            {patient.email && (
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4 text-purple-500" />
                <span className="truncate">{patient.email}</span>
              </div>
            )}
            {patient.birth_date && (
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4 text-purple-500" />
                {format(new Date(patient.birth_date), "dd/MM/yyyy")}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}