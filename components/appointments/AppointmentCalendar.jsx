import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar, Clock } from "lucide-react";

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800 border-blue-200",
  confirmed: "bg-green-100 text-green-800 border-green-200",
  completed: "bg-gray-100 text-gray-800 border-gray-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
  no_show: "bg-orange-100 text-orange-800 border-orange-200",
};

export default function AppointmentCalendar({ appointments, onEdit, isLoading }) {
  if (isLoading) {
    return (
      <Card className="shadow-lg border-none">
        <CardHeader className="border-b bg-gray-50">
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const groupedByDate = appointments.reduce((acc, apt) => {
    const date = apt.appointment_date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(apt);
    return acc;
  }, {});

  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-white">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-600" />
          Calendário de Consultas
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {appointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Nenhuma consulta agendada</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedByDate).map(([date, dayAppointments]) => (
              <div key={date}>
                <h3 className="font-semibold text-lg mb-3 text-purple-900">
                  {format(parseISO(date), "EEEE, dd 'de' MMMM", { locale: ptBR })}
                </h3>
                <div className="space-y-3">
                  {dayAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      onClick={() => onEdit(apt)}
                      className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:border-purple-200 hover:bg-purple-50/50 cursor-pointer transition-all"
                    >
                      <div className="w-16 text-center">
                        <Clock className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                        <span className="font-semibold text-sm">{apt.appointment_time}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{apt.patient_name}</h4>
                        <p className="text-sm text-gray-500">
                          {apt.type === 'first_consultation' && 'Primeira Consulta'}
                          {apt.type === 'followup' && 'Acompanhamento'}
                          {apt.type === 'return' && 'Retorno'}
                          {apt.type === 'group_therapy' && 'Terapia em Grupo'}
                        </p>
                      </div>
                      <Badge className={`${statusColors[apt.status]} border`}>
                        {apt.status === 'scheduled' && 'Agendada'}
                        {apt.status === 'confirmed' && 'Confirmada'}
                        {apt.status === 'completed' && 'Concluída'}
                        {apt.status === 'cancelled' && 'Cancelada'}
                        {apt.status === 'no_show' && 'Faltou'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}