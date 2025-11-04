import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Save, X } from "lucide-react";
import { useState } from 'react';

export default function RecordForm({ record, patients, onSubmit, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(record || {
    patient_id: '',
    patient_name: '',
    session_date: '',
    chief_complaint: '',
    session_summary: '',
    interventions: '',
    observations: '',
    next_steps: '',
    diagnosis: '',
    confidential: true
  });

  const handlePatientChange = (patientId) => {
    const patient = patients.find(p => p.id === patientId);
    setFormData({
      ...formData,
      patient_id: patientId,
      patient_name: patient?.full_name || ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="shadow-xl border-none">
      <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-white">
        <CardTitle className="text-2xl">
          {record ? 'Editar Prontuário' : 'Novo Prontuário'}
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="patient">Paciente *</Label>
              <Select
                value={formData.patient_id}
                onValueChange={handlePatientChange}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o paciente" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      {patient.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="session_date">Data da Sessão *</Label>
              <Input
                id="session_date"
                type="date"
                value={formData.session_date}
                onChange={(e) => setFormData({...formData, session_date: e.target.value})}
                required
                className="border-gray-200 focus:border-purple-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chief_complaint">Queixa Principal</Label>
            <Textarea
              id="chief_complaint"
              value={formData.chief_complaint}
              onChange={(e) => setFormData({...formData, chief_complaint: e.target.value})}
              className="h-20 border-gray-200 focus:border-purple-500"
              placeholder="Motivo da consulta e queixa principal..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="session_summary">Resumo da Sessão</Label>
            <Textarea
              id="session_summary"
              value={formData.session_summary}
              onChange={(e) => setFormData({...formData, session_summary: e.target.value})}
              className="h-32 border-gray-200 focus:border-purple-500"
              placeholder="Descrição detalhada da sessão..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="interventions">Intervenções Realizadas</Label>
            <Textarea
              id="interventions"
              value={formData.interventions}
              onChange={(e) => setFormData({...formData, interventions: e.target.value})}
              className="h-24 border-gray-200 focus:border-purple-500"
              placeholder="Técnicas e intervenções aplicadas..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="observations">Observações Clínicas</Label>
            <Textarea
              id="observations"
              value={formData.observations}
              onChange={(e) => setFormData({...formData, observations: e.target.value})}
              className="h-24 border-gray-200 focus:border-purple-500"
              placeholder="Observações sobre o estado do paciente..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="next_steps">Próximos Passos</Label>
            <Textarea
              id="next_steps"
              value={formData.next_steps}
              onChange={(e) => setFormData({...formData, next_steps: e.target.value})}
              className="h-20 border-gray-200 focus:border-purple-500"
              placeholder="Planejamento para próximas sessões..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="diagnosis">Diagnóstico / Hipótese Diagnóstica</Label>
            <Textarea
              id="diagnosis"
              value={formData.diagnosis}
              onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
              className="h-20 border-gray-200 focus:border-purple-500"
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-3 border-t p-6 bg-gray-50">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
          >
            <Save className="w-4 h-4 mr-2" />
            {record ? 'Atualizar' : 'Salvar'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}