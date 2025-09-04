import React, { useState } from 'react';
import { DownloadIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';
import { getAssets, getAllMaintenance, getAllMovements, getAllDamageReports, getAllLossReports } from '../services/api';
import { exportToCsv } from '../utils/exportUtils';

interface ReportCardProps {
    title: string;
    description: string;
    isLoading: boolean;
    onExport: (format: 'CSV' | 'Excel') => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ title, description, isLoading, onExport }) => {
    const { t } = useTranslation();

    const buttonContent = (label: string) => (
        <>
            <DownloadIcon />
            <span className="ml-2">{isLoading ? t('reports.exporting') : label}</span>
        </>
    );

    return (
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-between">
            <div>
                <h3 className="text-xl font-bold text-dark-text">{title}</h3>
                <p className="text-medium-text mt-2">{description}</p>
            </div>
            <div className="mt-6 flex space-x-3">
                <button 
                    onClick={() => onExport('CSV')} 
                    disabled={isLoading}
                    className="flex-1 flex items-center justify-center bg-secondary text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition-colors disabled:bg-gray-400 disabled:cursor-wait"
                >
                    {buttonContent(t('reports.export_csv'))}
                </button>
                 <button 
                    onClick={() => onExport('Excel')} 
                    disabled={isLoading}
                    className="flex-1 flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-wait"
                 >
                    {buttonContent(t('reports.export_excel'))}
                </button>
            </div>
        </div>
    );
};


const ReportView: React.FC = () => {
    const { t } = useTranslation();
    const [loadingReport, setLoadingReport] = useState<string | null>(null);
    
    const handleExport = async (reportKey: string, format: 'CSV' | 'Excel') => {
        setLoadingReport(reportKey);
        const fileExt = format === 'Excel' ? 'xls' : 'csv';

        try {
            const allAssets = await getAssets();
            const assetMap = new Map(allAssets.map(asset => [asset.id, asset]));

            switch (reportKey) {
                case 'full_asset': {
                    const headers = ['ID', 'Name', 'Category', 'Location', 'Value', 'Purchase Date', 'Useful Life', 'Status'];
                    const data = allAssets.map(asset => [
                        asset.id, asset.name, asset.category, asset.location,
                        asset.value, asset.purchaseDate, asset.usefulLife, asset.status
                    ]);
                    exportToCsv(`full_asset_report.${fileExt}`, headers, data);
                    break;
                }
                case 'maintenance': {
                    const allMaintenance = await getAllMaintenance();
                    const headers = ['Asset ID', 'Asset Name', 'Date', 'Description', 'Status'];
                    const data = allMaintenance.map(m => [
                        m.assetId, assetMap.get(m.assetId)?.name || 'N/A', m.date, m.description, m.status
                    ]);
                    exportToCsv(`maintenance_history_report.${fileExt}`, headers, data);
                    break;
                }
                case 'audit': {
                    const allMovements = await getAllMovements();
                    const headers = ['Asset ID', 'Asset Name', 'New Location', 'Moved By', 'Moved At'];
                    const data = allMovements.map(m => [
                        m.assetId, assetMap.get(m.assetId)?.name || 'N/A', m.location, m.movedBy, m.movedAt
                    ]);
                    exportToCsv(`audit_trail_report.${fileExt}`, headers, data);
                    break;
                }
                case 'damage_loss': {
                    const [damageReports, lossReports] = await Promise.all([getAllDamageReports(), getAllLossReports()]);
                    const headers = ['Type', 'Asset ID', 'Asset Name', 'Description', 'Date', 'Status'];
                    const damageData = damageReports.map(d => ['Damage', d.assetId, assetMap.get(d.assetId)?.name || 'N/A', d.description, d.date, d.status]);
                    const lossData = lossReports.map(l => ['Loss', l.assetId, assetMap.get(l.assetId)?.name || 'N/A', l.description, l.date, l.status]);
                    exportToCsv(`damage_loss_report.${fileExt}`, headers, [...damageData, ...lossData]);
                    break;
                }
                default:
                    console.warn(`Unknown report key: ${reportKey}`);
            }
        } catch (error) {
            console.error(`Failed to export report ${reportKey}:`, error);
            alert(`Could not generate report. See console for details.`);
        } finally {
            setLoadingReport(null);
        }
    };

    const reports = [
        {
            key: 'full_asset',
            title: t('reports.cards.full_asset.title'),
            description: t('reports.cards.full_asset.description'),
        },
        {
            key: 'maintenance',
            title: t('reports.cards.maintenance.title'),
            description: t('reports.cards.maintenance.description'),
        },
        {
            key: 'audit',
            title: t('reports.cards.audit.title'),
            description: t('reports.cards.audit.description'),
        },
        {
            key: 'damage_loss',
            title: t('reports.cards.damage_loss.title'),
            description: t('reports.cards.damage_loss.description'),
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-4xl font-bold text-dark-text">{t('reports.title')}</h1>
            <p className="text-lg text-medium-text">{t('reports.description')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reports.map(report => (
                    <ReportCard 
                        key={report.key}
                        title={report.title} 
                        description={report.description}
                        isLoading={loadingReport === report.key}
                        onExport={(format) => handleExport(report.key, format)} 
                    />
                ))}
            </div>
        </div>
    );
};

export default ReportView;
