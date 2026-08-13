import * as yup from "yup";

/**
 * Declarative validation - yup is already a Railway-Oriented-Programming
 * pattern in disguise: each .required()/.oneOf() is a composable rule
 * chained together, short-circuiting to the first error message.
 */
export const createRepairJobSchema = yup.object({
  mas_vehicle_uid: yup.string().required("กรุณาเลือกยานพาหนะ"),
  repair_type: yup
    .mixed<"maintenance" | "breakdown" | "accident">()
    .oneOf(["maintenance", "breakdown", "accident"], "กรุณาเลือกประเภทงานซ่อม")
    .required("กรุณาเลือกประเภทงานซ่อม"),
  service_center_name: yup.string().required("กรุณาระบุศูนย์บริการ"),
});

export type CreateRepairJobFormValues = yup.InferType<typeof createRepairJobSchema>;

export const closeRepairJobSchema = yup.object({
  repair_cost: yup.number().min(0, "ค่าซ่อมต้องไม่ติดลบ").required("กรุณาระบุค่าซ่อม"),
});

export type CloseRepairJobFormValues = yup.InferType<typeof closeRepairJobSchema>;
