import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { format, parseISO } from "date-fns";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800 border-blue-200",
  confirmed: "bg-green-100 text-green-800 border-green-200",
  completed: "bg-gray-100 text-gray-800 border-gray-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
  no_show: "bg-orange-100 text-orange-800 border-orange-200",
};

export default function AppointmentList({ appointments, onEdit, isLoading }) {
  if (isLoading) {
    return (
      <Card className="shadow-lg border-none">
        <CardHeader className="border-b bg-gray-50">
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {Array(5).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-white">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-600" />
          Lista de Agendamentos
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {appointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Nenhuma consulta agendada</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>Paciente</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Horário</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Modalidade</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((apt) => (
                  <TableRow
                    key={apt.id}
                    onClick={() => onEdit(apt)}
                    className="cursor-pointer hover:bg-purple-50/50 transition-colors"
                  >
                    <TableCell className="font-medium">{apt.patient_name}</TableCell>
                    <TableCell>
                      {format(parseISO(apt.appointment_date), "dd/MM/yyyy")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {apt.appointment_time}
                      </div>
                    </TableCell>
                    <TableCell>
                      {apt.type === 'first_consultation' && 'Primeira'}
                      {apt.type === 'followup' && 'Acompanhamento'}
                      {apt.type === 'return' && 'Retorno'}
                      {apt.type === 'group_therapy' && 'Grupo'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {apt.modality === 'online' ? (
                          <><Video className="w-4 h-4" /> Online</>
                        ) : (
                          <><MapPin className="w-4 h-4" /> Presencial</>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${statusColors[apt.status]} border text-xs`}>
                        {apt.status === 'scheduled' && 'Agendada'}
                        {apt.status === 'confirmed' && 'Confirmada'}
                        {apt.status === 'completed' && 'Concluída'}
                        {apt.status === 'cancelled' && 'Cancelada'}
                        {apt.status === 'no_show' && 'Faltou'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}