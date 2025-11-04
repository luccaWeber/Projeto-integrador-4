import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar as CalendarIcon, Plus } from "lucide-react";
import { useState } from "react";

import AppointmentCalendar from "../components/appointments/AppointmentCalendar";
import AppointmentForm from "../components/appointments/AppointmentForm";
import AppointmentList from "../components/appointments/AppointmentList";

export default function Appointments() {
  const [showForm, setShowForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [viewMode, setViewMode] = useState("calendar");
  
  const queryClient = useQueryClient();

  const { data: appointments, isLoading } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => base44.entities.Appointment.list('-appointment_date'),
    initialData: [],
  });

  const { data: patients } = useQuery({
    queryKey: ['patients'],
    queryFn: () => base44.entities.Patient.list(),
    initialData: [],
  });

  const createAppointmentMutation = useMutation({
    mutationFn: (appointmentData) => base44.entities.Appointment.create(appointmentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      setShowForm(false);
      setEditingAppointment(null);
    },
  });

  const updateAppointmentMutation = useMutation({
    mutationFn: ({ id, appointmentData }) => 
      base44.entities.Appointment.update(id, appointmentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      setShowForm(false);
      setEditingAppointment(null);
    },
  });

  const handleSubmit = (appointmentData) => {
    if (editingAppointment) {
      updateAppointmentMutation.mutate({ 
        id: editingAppointment.id, 
        appointmentData 
      });
    } else {
      createAppointmentMutation.mutate(appointmentData);
    }
  };

  const handleEdit = (appointment) => {
    setEditingAppointment(appointment);
    setShowForm(true);
  };

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Agendamentos
            </h1>
            <p className="text-gray-500">Gerencie consultas e horários</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Button
              variant={viewMode === "calendar" ? "default" : "outline"}
              onClick={() => setViewMode("calendar")}
              className={viewMode === "calendar" ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              <CalendarIcon className="w-4 h-4 mr-2" />
              Calendário
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              Lista
            </Button>
            <Button 
              onClick={() => {
                setShowForm(true);
                setEditingAppointment(null);
              }}
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-500/30"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Consulta
            </Button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <AppointmentForm
                appointment={editingAppointment}
                patients={patients}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingAppointment(null);
                }}
                isSubmitting={createAppointmentMutation.isPending || updateAppointmentMutation.isPending}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {!showForm && (
          <AnimatePresence mode="wait">
            {viewMode === "calendar" ? (
              <motion.div
                key="calendar"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AppointmentCalendar
                  appointments={appointments}
                  onEdit={handleEdit}
                  isLoading={isLoading}
                />
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AppointmentList
                  appointments={appointments}
                  onEdit={handleEdit}
                  isLoading={isLoading}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}