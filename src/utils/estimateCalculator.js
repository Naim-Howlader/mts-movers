import { estimationPricing } from '../config/estimationPricing'
import {
  demoDistances,
  fallbackDistances,
} from '../data/chattogramAreas'
import { allInventoryItems } from '../data/inventory'
import { estimateServices } from '../data/estimateServices'

function distanceKey(a, b) {
  return [a, b].sort().join('|')
}

export function getDemoDistanceKm(fromAreaId, toAreaId) {
  if (!fromAreaId || !toAreaId) return 0
  if (fromAreaId === toAreaId) return fallbackDistances.defaultSameArea
  if (fromAreaId === 'other' || toAreaId === 'other') return fallbackDistances.other

  const mapped = demoDistances[distanceKey(fromAreaId, toAreaId)]
  if (typeof mapped === 'number') return mapped
  return fallbackDistances.defaultDifferent
}

function parseFloor(value) {
  const n = Number(value)
  if (!Number.isFinite(n) || n < 0) return 0
  return Math.floor(n)
}

function floorCharge(floors, hasElevator) {
  if (floors <= 0) return 0
  const rate = hasElevator
    ? estimationPricing.floorChargeWithElevator
    : estimationPricing.floorChargeWithoutElevator
  return floors * rate
}

export function calculateEstimate(state) {
  const {
    shiftingType,
    fromArea,
    toArea,
    fromFloor,
    toFloor,
    fromElevator,
    toElevator,
    inventory,
    selectedServices,
  } = state

  const baseCharge = estimationPricing.baseCharges[shiftingType] || 0
  const distanceKm = getDemoDistanceKm(fromArea, toArea)
  const distanceCharge = distanceKm * estimationPricing.distancePerKm

  const inventoryDetails = []
  let inventoryCharge = 0
  let inventoryCount = 0

  Object.entries(inventory || {}).forEach(([itemId, qty]) => {
    const quantity = Number(qty) || 0
    if (quantity <= 0) return
    const item = allInventoryItems.find((i) => i.id === itemId)
    if (!item) return
    const subtotal = item.price * quantity
    inventoryCharge += subtotal
    inventoryCount += quantity
    inventoryDetails.push({
      id: item.id,
      nameBn: item.nameBn,
      nameEn: item.nameEn,
      quantity,
      unitPrice: item.price,
      subtotal,
    })
  })

  const serviceDetails = []
  let servicesCharge = 0
  ;(selectedServices || []).forEach((serviceId) => {
    const service = estimateServices.find((s) => s.id === serviceId)
    if (!service) return
    servicesCharge += service.price
    serviceDetails.push({
      id: service.id,
      title: service.title,
      english: service.english,
      price: service.price,
    })
  })

  const pickupFloorCharge = floorCharge(parseFloor(fromFloor), !!fromElevator)
  const destinationFloorCharge = floorCharge(parseFloor(toFloor), !!toElevator)
  const floorHandlingCharge = pickupFloorCharge + destinationFloorCharge

  const subtotalBeforeComplexity =
    baseCharge +
    distanceCharge +
    inventoryCharge +
    servicesCharge +
    floorHandlingCharge

  const complexityCharge = Math.round(
    subtotalBeforeComplexity * estimationPricing.complexityRate,
  )

  const total = subtotalBeforeComplexity + complexityCharge
  const estimatedMin = Math.round(total * estimationPricing.rangeMinFactor)
  const estimatedMax = Math.round(total * estimationPricing.rangeMaxFactor)

  return {
    baseCharge,
    distanceKm,
    distanceCharge,
    inventoryCharge,
    inventoryCount,
    inventoryDetails,
    servicesCharge,
    serviceDetails,
    floorHandlingCharge,
    pickupFloorCharge,
    destinationFloorCharge,
    complexityCharge,
    total,
    estimatedMin,
    estimatedMax,
  }
}

export function formatBdt(amount) {
  return `৳${Number(amount || 0).toLocaleString('en-BD')}`
}
