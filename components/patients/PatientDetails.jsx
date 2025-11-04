import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import {
    Calendar,
    Edit,
    FileText,
    Heart,
    Mail,
    MapPin,
    Phone,
    User,
    X
} from "lucide-react";

export default function PatientDetails({ patient, onEdit, onClose }) {
  return (
    <Card className="shadow-xl border-none">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-purple-500/30">
              {patient.full_name?.[0]?.toUpperCase() || 'P'}
            </div>
            <div>
              <CardTitle className="text-2xl mb-1">{patient.full_name}</CardTitle>
              <Badge className={`${
                patient.status === 'active' 
                  ? 'bg-green-100 text-green-800 border-green-200' 
                  : 'bg-gray-100 text-gray-800 border-gray-200'
              } border`}>
                {patient.status === 'active' ? 'Paciente Ativo' : 'Paciente Inativo'}
              </Badge>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {patient.phone && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Phone className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Telefone</p>
                <p className="font-medium">{patient.phone}</p>
              </div>
            </div>
          )}

          {patient.email && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Mail className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium truncate">{patient.email}</p>
              </div>
            </div>
          )}

          {patient.birth_date && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Data de Nascimento</p>
                <p className="font-medium">
                  {format(new Date(patient.birth_date), "dd/MM/yyyy")}
                </p>
              </div>
            </div>
          )}

          {patient.cpf && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">CPF</p>
                <p className="font-medium">{patient.cpf}</p>
              </div>
            </div>
          )}

          {patient.health_insurance && (
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Heart className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Plano de Saúde</p>
                <p className="font-medium">{patient.health_insurance}</p>
              </div>
            </div>
          )}
        </div>

        {patient.address && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <MapPin className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Endereço</p>
              <p className="font-medium">{patient.address}</p>
            </div>
          </div>
        )}

        {(patient.emergency_contact || patient.emergency_phone) && (
          <div className="pt-4 border-t">
            <h3 className="font-semibold text-gray-900 mb-3">Contato de Emergência</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {patient.emergency_contact && (
                <div>
                  <p className="text-sm text-gray-500">Nome</p>
                  <p className="font-medium">{patient.emergency_contact}</p>
                </div>
              )}
              {patient.emergency_phone && (
                <div>
                  <p className="text-sm text-gray-500">Telefone</p>
                  <p className="font-medium">{patient.emergency_phone}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {patient.notes && (
          <div className="flex items-start gap-3 pt-4 border-t">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Observações</p>
              <p className="text-gray-700 whitespace-pre-wrap">{patient.notes}</p>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="border-t p-6 bg-gray-50">
        <Button
          onClick={() => onEdit(patient)}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
        >
          <Edit className="w-4 h-4 mr-2" />
          Editar Paciente
        </Button>
      </CardFooter>
    </Card>
  );
}