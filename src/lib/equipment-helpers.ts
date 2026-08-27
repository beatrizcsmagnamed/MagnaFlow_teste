import { Equipment, Equipment as EquipmentType } from "@/data/mockData";

/**
 * Computa o status de um equipamento baseado na última manutenção
 * Se passou mais de 1 ano e não está em manutenção, marca como "precisa_manutencao"
 */
export const computeEquipmentStatus = (
  equipment: EquipmentType,
  referenceDate: Date = new Date()
): EquipmentType => {
  const diffMs = referenceDate.getTime() - equipment.lastMaintenance.getTime();
  const diffYears = diffMs / (1000 * 60 * 60 * 24 * 365);

  if (diffYears > 1 && equipment.status !== "em_manutencao") {
    return { ...equipment, status: "precisa_manutencao" as const };
  }

  return equipment;
};

/**
 * Computa status para múltiplos equipamentos
 */
export const computeEquipmentStatusBatch = (
  equipments: EquipmentType[],
  referenceDate: Date = new Date()
): EquipmentType[] => {
  return equipments.map((eq) => computeEquipmentStatus(eq, referenceDate));
};
