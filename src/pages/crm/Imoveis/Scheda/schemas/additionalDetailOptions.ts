import type { TFunction } from 'i18next'
import {
  PropertyAdditionalDetailBuildingClass,
  PropertyAdditionalDetailEnergyClass,
  PropertyAdditionalDetailKitchenType,
} from '@/api/generated/models'

const filled = <T,>(values: Record<string, T>) => Object.values(values).filter((value): value is NonNullable<T> => !!value)

export const getEnergyClassOptions = () =>
  filled(PropertyAdditionalDetailEnergyClass).map((value) => ({ value, label: value }))

export const getKitchenTypeOptions = (t: TFunction<'imoveis'>) =>
  filled(PropertyAdditionalDetailKitchenType).map((value) => ({ value, label: t(`options.kitchenType.${value}`) }))

export const getBuildingClassOptions = (t: TFunction<'imoveis'>) =>
  filled(PropertyAdditionalDetailBuildingClass).map((value) => ({ value, label: t(`options.buildingClass.${value}`) }))
