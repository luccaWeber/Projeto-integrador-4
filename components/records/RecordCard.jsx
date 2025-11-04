import { Card, CardContent } from "@/components/ui/card";
import { format, parseISO } from "date-fns";
import { motion } from "framer-motion";
import { Calendar, FileText } from "lucide-react";

export default function RecordCard({ record, onClick }) {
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
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">
                {format(parseISO(record.session_date), "dd/MM/yyyy")}
              </p>
            </div>
          </div>
          
          <h3 className="font-bold text-lg text-gray-900 mb-2">
            {record.patient_name}
          </h3>
          
          {record.chief_complaint && (
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
              {record.chief_complaint}
            </p>
          )}
          
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Calendar className="w-3 h-3" />
            Sessão em {format(parseISO(record.session_date), "dd/MM/yyyy")}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}