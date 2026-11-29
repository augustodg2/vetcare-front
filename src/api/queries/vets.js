import { useQuery } from "@tanstack/react-query";
import { api } from "@/api";

export const vetKeys = {
  all: ["vets"],
  everyone: (status) => [...vetKeys.all, "all", { status }],
};

export const useAllVets = ({ status, enabled = true } = {}) =>
  useQuery({
    enabled,
    queryKey: vetKeys.everyone(status),
    queryFn: () => api.vets.listAll({ status }),
  });

export const useActiveVets = ({ enabled = true } = {}) =>
  useAllVets({ status: ["ACTIVE"], enabled });
