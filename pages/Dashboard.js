import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { isToday, parseISO } from "date-fns";
import {
    Calendar,
    CheckCircle2,
    FileText,
    Users
} from "lucide-react";

import RecentPatients from "../components/dashboard/RecentPatients";
import StatsCard from "../components/dashboard/StatsCard";
import UpcomingAppointments from "../components/dashboard/UpcomingAppointments";

export default function Dashboard() {
  const { data: patients, isLoading: loadingPatients } = useQuery({
    queryKey: ['patients'],
    queryFn: () => base44.entities.Patient.list('-created_date'),
    initialData: [],
  });

  const { data: appointments, isLoading: loadingAppointments } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => base44.entities.Appointment.list('-appointment_date'),
    initialData: [],
  });

  const { data: records, isLoading: loadingRecords } = useQuery({
    queryKey: ['records'],
    queryFn: () => base44.entities.MedicalRecord.list('-created_date'),
    initialData: [],
  });

  const todayAppointments = appointments.filter(apt => {
    if (!apt.appointment_date) return false;
    try {
      return isToday(parseISO(apt.appointment_date));
    } catch {
      return false;
    }
  });

  const activePatients = patients.filter(p => p.status === 'active').length;
  const completedToday = todayAppointments.filter(a => a.status === 'completed').length;
  const pendingToday = todayAppointments.filter(a => a.status === 'scheduled' || a.status === 'confirmed').length;

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Página Inicial
        </h1>
        <p className="text-gray-500">Visão geral da sua clínica</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Pacientes Ativos"
          value={activePatients}
          icon={Users}
          color="purple"
          trend={patients.length > 0 ? `${patients.length} total` : 'Nenhum paciente'}
          isLoading={loadingPatients}
        />
        
        <StatsCard
          title="Consultas Hoje"
          value={todayAppointments.length}
          icon={Calendar}
          color="blue"
          trend={pendingToday > 0 ? `${pendingToday} pendentes` : 'Nenhuma pendente'}
          isLoading={loadingAppointments}
        />
        
        <StatsCard
          title="Atendimentos Hoje"
          value={completedToday}
          icon={CheckCircle2}
          color="green"
          trend="Concluídas hoje"
          isLoading={loadingAppointments}
        />
        
        <StatsCard
          title="Prontuários"
          value={records.length}
          icon={FileText}
          color="indigo"
          trend="Total de registros"
          isLoading={loadingRecords}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UpcomingAppointments 
            appointments={appointments}
            isLoading={loadingAppointments}
          />
        </div>
        
        <div>
          <RecentPatients 
            patients={patients}
            isLoading={loadingPatients}
          />
        </div>
      </div>
    </div>
  );
}