import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Users } from "lucide-react";

export default function RecentPatients({ patients, isLoading }) {
  const recentPatients = patients.slice(0, 5);

  if (isLoading) {
    return (
      <Card className="shadow-lg border-none">
        <CardHeader className="border-b bg-gray-50">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            Pacientes Recentes
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-1" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-white">
        <CardTitle className="flex items-center gap-2 text-gray-900">
          <Users className="w-5 h-5 text-purple-600" />
          Pacientes Recentes
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {recentPatients.length === 0 ? (
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Nenhum paciente cadastrado</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPatients.map((patient, index) => (
              <div
                key={patient.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50/50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                  ['bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-indigo-500', 'bg-pink-500'][index % 5]
                }`}>
                  {patient.full_name?.[0]?.toUpperCase() || 'P'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {patient.full_name}
                  </p>
                  <p className="text-xs text-gray-500">
                    Cadastrado em {format(new Date(patient.created_date), "dd/MM/yyyy", { locale: ptBR })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}