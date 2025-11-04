import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { format, parseISO } from "date-fns";
import {
    Edit,
    Eye,
    FileText,
    Lightbulb,
    Stethoscope,
    TrendingUp,
    User,
    X
} from "lucide-react";

export default function RecordDetails({ record, onEdit, onClose }) {
  return (
    <Card className="shadow-xl border-none">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl mb-1">Prontuário</CardTitle>
              <p className="text-sm text-gray-500">
                {record.patient_name} - {format(parseISO(record.session_date), "dd/MM/yyyy")}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {record.chief_complaint && (
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <User className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Queixa Principal</p>
              <p className="text-gray-700 whitespace-pre-wrap">{record.chief_complaint}</p>
            </div>
          </div>
        )}

        {record.session_summary && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Resumo da Sessão</p>
              <p className="text-gray-700 whitespace-pre-wrap">{record.session_summary}</p>
            </div>
          </div>
        )}

        {record.interventions && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Stethoscope className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Intervenções Realizadas</p>
              <p className="text-gray-700 whitespace-pre-wrap">{record.interventions}</p>
            </div>
          </div>
        )}

        {record.observations && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Eye className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Observações Clínicas</p>
              <p className="text-gray-700 whitespace-pre-wrap">{record.observations}</p>
            </div>
          </div>
        )}

        {record.next_steps && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Próximos Passos</p>
              <p className="text-gray-700 whitespace-pre-wrap">{record.next_steps}</p>
            </div>
          </div>
        )}

        {record.diagnosis && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Lightbulb className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Diagnóstico</p>
              <p className="text-gray-700 whitespace-pre-wrap">{record.diagnosis}</p>
            </div>
          </div>
        )}

        {record.confidential && (
          <div className="pt-4 border-t">
            <Badge className="bg-purple-100 text-purple-800 border-purple-200 border">
              Registro Confidencial - Protegido pela LGPD
            </Badge>
          </div>
        )}
      </CardContent>

      <CardFooter className="border-t p-6 bg-gray-50">
        <Button
          onClick={() => onEdit(record)}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
        >
          <Edit className="w-4 h-4 mr-2" />
          Editar Prontuário
        </Button>
      </CardFooter>
    </Card>
  );
}