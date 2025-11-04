import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Filter, Plus, Search } from "lucide-react";
import { useState } from "react";

import RecordCard from "../components/records/RecordCard";
import RecordDetails from "../components/records/RecordDetails";
import RecordForm from "../components/records/RecordForm";

export default function MedicalRecords() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPatient, setFilterPatient] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  
  const queryClient = useQueryClient();

  const { data: records, isLoading } = useQuery({
    queryKey: ['records'],
    queryFn: () => base44.entities.MedicalRecord.list('-session_date'),
    initialData: [],
  });

  const { data: patients } = useQuery({
    queryKey: ['patients'],
    queryFn: () => base44.entities.Patient.list(),
    initialData: [],
  });

  const createRecordMutation = useMutation({
    mutationFn: (recordData) => base44.entities.MedicalRecord.create(recordData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
      setShowForm(false);
      setEditingRecord(null);
    },
  });

  const updateRecordMutation = useMutation({
    mutationFn: ({ id, recordData }) => base44.entities.MedicalRecord.update(id, recordData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
      setShowForm(false);
      setEditingRecord(null);
      setSelectedRecord(null);
    },
  });

  const handleSubmit = (recordData) => {
    if (editingRecord) {
      updateRecordMutation.mutate({ id: editingRecord.id, recordData });
    } else {
      createRecordMutation.mutate(recordData);
    }
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setShowForm(true);
    setSelectedRecord(null);
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = 
      record.patient_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.chief_complaint?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPatient = filterPatient === "all" || record.patient_id === filterPatient;
    
    return matchesSearch && matchesPatient;
  });

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Prontuários
            </h1>
            <p className="text-gray-500">Registros clínicos e evolutivos</p>
          </div>
          <Button 
            onClick={() => {
              setShowForm(true);
              setEditingRecord(null);
            }}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg shadow-purple-500/30"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Prontuário
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Buscar por paciente ou queixa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
            />
          </div>
          <Select value={filterPatient} onValueChange={setFilterPatient}>
            <SelectTrigger className="w-full md:w-64 h-12">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filtrar por paciente" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os pacientes</SelectItem>
              {patients.map((patient) => (
                <SelectItem key={patient.id} value={patient.id}>
                  {patient.full_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <AnimatePresence mode="wait">
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <RecordForm
                record={editingRecord}
                patients={patients}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingRecord(null);
                }}
                isSubmitting={createRecordMutation.isPending || updateRecordMutation.isPending}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {selectedRecord && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <RecordDetails
                record={selectedRecord}
                onEdit={handleEdit}
                onClose={() => setSelectedRecord(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {!showForm && !selectedRecord && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredRecords.map((record) => (
                <RecordCard
                  key={record.id}
                  record={record}
                  onClick={() => setSelectedRecord(record)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {!isLoading && filteredRecords.length === 0 && !showForm && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchTerm || filterPatient !== "all" 
                ? "Nenhum prontuário encontrado" 
                : "Nenhum prontuário registrado"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}