import { Asset, AssetStatus, AssetMovement, Maintenance, MaintenanceStatus, User, DamageReport, LossReport } from '../types';

// Seed data for assets to make the app interactive from the start
const initialAssets: Asset[] = [
    {
        id: 'ASSET-001',
        name: 'Dell Latitude 7420 Laptop',
        category: 'Electronics',
        location: 'Office A-101',
        value: 25000000,
        purchaseDate: '2023-01-15',
        usefulLife: 3,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-001'
    },
    {
        id: 'ASSET-002',
        name: 'Herman Miller Aeron Chair',
        category: 'Furniture',
        location: 'Office A-101',
        value: 15000000,
        purchaseDate: '2023-01-15',
        usefulLife: 10,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-002'
    },
    {
        id: 'ASSET-003',
        name: 'Samsung 49" Odyssey G9 Monitor',
        category: 'Electronics',
        location: 'Office B-205',
        value: 22000000,
        purchaseDate: '2022-11-20',
        usefulLife: 4,
        status: AssetStatus.InRepair,
        qrCodeUrl: 'ASSET-003'
    },
    {
        id: 'ASSET-004',
        name: 'Toyota Avanza 2022',
        category: 'Vehicle',
        location: 'Parking Lot',
        value: 250000000,
        purchaseDate: '2022-08-01',
        usefulLife: 7,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-004'
    },
    {
        id: 'ASSET-005',
        name: 'Epson EB-X06 Projector',
        category: 'Electronics',
        location: 'Meeting Room 3',
        value: 7500000,
        purchaseDate: '2021-05-10',
        usefulLife: 5,
        status: AssetStatus.Disposed,
        qrCodeUrl: 'ASSET-005'
    },
    {
        id: 'ASSET-006',
        name: 'iPhone 13 Pro',
        category: 'Electronics',
        location: 'Unassigned',
        value: 18000000,
        purchaseDate: '2022-02-18',
        usefulLife: 3,
        status: AssetStatus.Lost,
        qrCodeUrl: 'ASSET-006'
    },
    {
        id: 'ASSET-007',
        name: 'Conference Table',
        category: 'Furniture',
        location: 'Meeting Room 1',
        value: 12000000,
        purchaseDate: '2020-03-01',
        usefulLife: 15,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-007'
    },
    {
        id: 'ASSET-008',
        name: 'Canon EOS R6 Camera',
        category: 'Electronics',
        location: 'Marketing Dept',
        value: 40000000,
        purchaseDate: '2023-06-30',
        usefulLife: 5,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-008'
    },
    {
        id: 'ASSET-009',
        name: 'Standing Desk Frame',
        category: 'Furniture',
        location: 'Office B-210',
        value: 5000000,
        purchaseDate: '2023-02-01',
        usefulLife: 8,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-009'
    },
    {
        id: 'ASSET-010',
        name: 'Mitsubishi Xpander',
        category: 'Vehicle',
        location: 'Parking Lot',
        value: 300000000,
        purchaseDate: '2023-09-01',
        usefulLife: 7,
        status: AssetStatus.InUse,
        qrCodeUrl: 'ASSET-010'
    }
];


let assets: Asset[] = [...initialAssets];
// Use a counter for new IDs to prevent duplicates after deletion
let nextAssetIdCounter = assets.length + 1;

let movements: AssetMovement[] = [];

let maintenance: Maintenance[] = [];

let damageReports: DamageReport[] = [];

let lossReports: LossReport[] = [];

let users: User[] = [
    { id: 'USR-001', name: 'I Gede Audita', role: 'Admin' },
    { id: 'USR-002', name: 'Ezraliano', role: 'Manager' },
    { id: 'USR-003', name: 'Charlie Brown', role: 'Staff' },
];

const simulateDelay = <T,>(data: T): Promise<T> => new Promise(res => setTimeout(() => res(data), 500));

export const getAssets = async (filters: { category?: string, location?: string, status?: string } = {}): Promise<Asset[]> => {
  let filteredAssets = assets;
  if (filters.category) {
    filteredAssets = filteredAssets.filter(a => a.category === filters.category);
  }
  if (filters.location) {
    filteredAssets = filteredAssets.filter(a => a.location === filters.location);
  }
  if (filters.status) {
    filteredAssets = filteredAssets.filter(a => a.status === filters.status);
  }
  return simulateDelay(filteredAssets);
};

export const getAssetById = async (id: string): Promise<Asset | undefined> => {
  return simulateDelay(assets.find(a => a.id === id));
};

export const addAsset = async (assetData: Omit<Asset, 'id' | 'qrCodeUrl'>): Promise<Asset> => {
  const newId = `ASSET-${String(nextAssetIdCounter++).padStart(3, '0')}`;
  const newAsset: Asset = {
    ...assetData,
    id: newId,
    qrCodeUrl: newId,
  };
  assets.push(newAsset);
  return simulateDelay(newAsset);
};

export const addBulkAssets = async (assetsData: Omit<Asset, 'id' | 'qrCodeUrl'>[]): Promise<Asset[]> => {
    const newAssets: Asset[] = [];
    assetsData.forEach(assetData => {
        const newId = `ASSET-${String(nextAssetIdCounter++).padStart(3, '0')}`;
        const newAsset: Asset = {
            ...assetData,
            id: newId,
            qrCodeUrl: newId,
        };
        assets.push(newAsset);
        newAssets.push(newAsset);
    });
    return simulateDelay(newAssets);
};

export const updateAsset = async (id: string, assetData: Partial<Asset>): Promise<Asset | undefined> => {
  const index = assets.findIndex(a => a.id === id);
  if (index !== -1) {
    assets[index] = { ...assets[index], ...assetData };
    return simulateDelay(assets[index]);
  }
  return simulateDelay(undefined);
};

export const deleteAsset = async (id: string): Promise<boolean> => {
  const index = assets.findIndex(a => a.id === id);
  if (index !== -1) {
    assets.splice(index, 1);
    return simulateDelay(true);
  }
  return simulateDelay(false);
};

export const getAssetHistory = async (assetId: string): Promise<AssetMovement[]> => {
  return simulateDelay(movements.filter(m => m.assetId === assetId).sort((a, b) => new Date(b.movedAt).getTime() - new Date(a.movedAt).getTime()));
};

export const getAllMovements = async (): Promise<AssetMovement[]> => {
  return simulateDelay(movements.sort((a, b) => new Date(b.movedAt).getTime() - new Date(a.movedAt).getTime()));
};


export const addAssetMovement = async (data: { assetId: string; location: string; movedBy: string }): Promise<Asset> => {
    const { assetId, location, movedBy } = data;
    
    const assetIndex = assets.findIndex(a => a.id === assetId);
    if (assetIndex === -1) {
        throw new Error("Asset not found");
    }

    assets[assetIndex].location = location;

    const newMovement: AssetMovement = {
        id: `MOV-${String(movements.length + 1).padStart(3, '0')}`,
        assetId: assetId,
        location: location,
        movedAt: new Date().toISOString(),
        movedBy: movedBy,
    };
    movements.push(newMovement);

    return simulateDelay(assets[assetIndex]);
};

export const getMaintenanceHistory = async (assetId: string): Promise<Maintenance[]> => {
  return simulateDelay(maintenance.filter(m => m.assetId === assetId));
};

export const getAllMaintenance = async (): Promise<Maintenance[]> => {
    return simulateDelay(maintenance);
};


export const addMaintenance = async (maintData: Omit<Maintenance, 'id'>): Promise<Maintenance> => {
    const newMaint = { ...maintData, id: `MNT-${String(maintenance.length + 1).padStart(3, '0')}` };
    maintenance.push(newMaint);
    return simulateDelay(newMaint);
};

export const getDamageReports = async (assetId: string): Promise<DamageReport[]> => {
    return simulateDelay(damageReports.filter(d => d.assetId === assetId));
};

export const getAllDamageReports = async (): Promise<DamageReport[]> => {
    return simulateDelay(damageReports);
};

export const addDamageReport = async (reportData: Omit<DamageReport, 'id' | 'status'>): Promise<DamageReport> => {
    const newReport: DamageReport = {
        ...reportData,
        id: `DMG-${String(damageReports.length + 1).padStart(3, '0')}`,
        status: 'Reported',
    };
    damageReports.push(newReport);
    return simulateDelay(newReport);
};

export const getLossReports = async (assetId: string): Promise<LossReport[]> => {
    return simulateDelay(lossReports.filter(l => l.assetId === assetId));
};

export const getAllLossReports = async (): Promise<LossReport[]> => {
    return simulateDelay(lossReports);
};

export const addLossReport = async (reportData: Omit<LossReport, 'id' | 'status'>): Promise<LossReport> => {
    const newReport: LossReport = {
        ...reportData,
        id: `LSS-${String(lossReports.length + 1).padStart(3, '0')}`,
        status: 'Reported',
    };
    lossReports.push(newReport);
    return simulateDelay(newReport);
};


export const getUsers = async (): Promise<User[]> => {
    return simulateDelay(users);
};

export const getDashboardStats = async () => {
    const totalAssets = assets.length;
    const totalAssetValue = assets.reduce((sum, asset) => sum + asset.value, 0);
    const inRepair = assets.filter(a => a.status === AssetStatus.InRepair).length;
    const disposed = assets.filter(a => a.status === AssetStatus.Disposed).length;
    
    const byCategory = assets.reduce((acc, asset) => {
        acc[asset.category] = (acc[asset.category] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const byLocation = assets.reduce((acc, asset) => {
        acc[asset.location] = (acc[asset.location] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    return simulateDelay({
        totalAssets,
        totalAssetValue,
        inRepair,
        disposed,
        byCategory: Object.entries(byCategory).map(([name, value]) => ({ name, value })),
        byLocation: Object.entries(byLocation).map(([name, value]) => ({ name, value }))
    });
};