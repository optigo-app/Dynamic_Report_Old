//  http://localhost:3000/testreport/?sp=9&ifid=SampleDatePass&pid=18676
// otherreportfilter

import React, { useState } from 'react'
import dayjs from 'dayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { Select, MenuItem, FormControl } from '@mui/material'
import { Filter, RotateCw, Gem } from 'lucide-react'
import './GoldProductionSaleSummary.scss'

const DEFAULT_FILTERS = {
    metal: 'Gold',
    from: dayjs('2025-06-01'),
    to: dayjs('2025-08-16'),
}

const METALS = ['Gold', 'Silver', 'Platinum']

// Replace with API response after Apply
const DUMMY_DATA = {
    metalStock: 3500,
    findingStock: 1200,
    wipStock: 2750,
    loss: 3000,
    refining: 2900,
    netLoss: 100,
    metalInfoLoss: 80,
    diamondInfoLoss: 20,
    expensesWeight: 100,
    expensesAmount: 150000,
    wastage: 1.3,
    purity: [
        { karat: '14K', value: 59.3 },
        { karat: '18K', value: 76.3 },
        { karat: '22K', value: 93.3 },
    ],
    soldStock: 8200,
}

const dateFieldSx = {
    '& .MuiOutlinedInput-root': {
        height: 48,
        borderRadius: '10px',
        background: '#fff',
        fontSize: 15,
        color: '#4b5563',
        '& fieldset': { borderColor: '#d9dee7' },
        '&:hover fieldset': { borderColor: '#9aa7bd' },
        '&.Mui-focused fieldset': { borderColor: '#0d63e8', borderWidth: 1.5 },
    },
}

const GoldProductionSaleSummary = () => {
    const [filters, setFilters] = useState(DEFAULT_FILTERS)
    const [data, setData] = useState(DUMMY_DATA)

    const handleApply = () => {
        // call API with filters.metal, filters.from.format('YYYY-MM-DD'), filters.to.format('YYYY-MM-DD')
        setData(DUMMY_DATA)
    }

    const handleReset = () => {
        setFilters(DEFAULT_FILTERS)
        setData(DUMMY_DATA)
    }

    const rows = [
        { label: 'Metal Stock', value: data.metalStock },
        { label: 'Finding Stock', value: data.findingStock },
        { label: 'WIP Stock', value: data.wipStock },
        { label: 'Loss', value: data.loss },
        { label: 'Refining', value: data.refining },
        { label: 'Net Loss', value: data.netLoss },
        { label: 'Metal Info Loss', value: data.metalInfoLoss },
        { label: 'Diamond Info Loss', value: data.diamondInfoLoss },
        {
            label: 'Expenses',
            value: `${data.expensesWeight} (${data.expensesAmount} in Amount)`,
        },
        { label: 'Wastage', value: data.wastage, variant: 'wastage' },
        {
            label: 'Actual Purity in Production',
            variant: 'purity',
            value: (
                <span className="gps__purity">
                    {data.purity.map((p) => (
                        <span key={p.karat}>
                            {p.karat} : {p.value}
                        </span>
                    ))}
                </span>
            ),
        },
        { label: 'Sold Stock', value: data.soldStock },
    ]

    // Unicode-safe base64 (plain btoa breaks on non-ASCII characters)
    const toBase64 = (str) => {
        const bytes = new TextEncoder().encode(str)
        let binary = ''
        bytes.forEach((b) => (binary += String.fromCharCode(b)))
        return window.btoa(binary)
    }

    const handleNavigation = (row) => {
        const otherFilter = {
            metaltype: filters.metal,
            fromdate: filters.from.format('DD/MM/YYYY'),
            todate: filters.to.format('DD/MM/YYYY'),
        }
        const otherReportFilter = encodeURIComponent(toBase64(JSON.stringify(otherFilter)))

        const tabUrl =
            'http://nzen/R50B3/task/app/CentralApi?PRT=101' +
            '&yc=e3tuemVufX17ezIwfX17e29yYWlsMjV9fXt7b3JhaWwyNX19' +
            '&ifid=Sample1Dx&pid=18578'

        window.parent?.postMessage(
            {
                type: 'ADD_TAB',
                evt: 'DynamicReport',
                payload: { TabName: row.label, TabUrl: tabUrl },
            },
            'http://nzen' // restrict the target origin
        )
    }

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <div className="gps">
                {/* ---------- Filter bar ---------- */}
                <div className="gps__filters">
                    <div className="gps__field gps__field--metal">
                        <label className="gps__label">Metal Type</label>
                        <FormControl fullWidth>
                            <Select
                                value={filters.metal}
                                onChange={(e) => setFilters({ ...filters, metal: e.target.value })}
                                startAdornment={<Gem size={20} className="gps__metal-icon" />}
                                sx={{
                                    height: 48,
                                    borderRadius: '10px',
                                    background: '#fff',
                                    fontWeight: 500,
                                    color: '#e11d2e',
                                    '& fieldset': { borderColor: '#d9dee7' },
                                    '& .MuiSelect-select': { paddingLeft: '10px' },
                                }}
                            >
                                {METALS.map((m) => (
                                    <MenuItem key={m} value={m}>
                                        {m}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>

                    <div className="gps__field gps__field--dates">
                        <label className="gps__label">Date Filter</label>
                        <div className="gps__date-range">
                            <DatePicker
                                value={filters.from}
                                format="DD/MM/YYYY"
                                maxDate={filters.to}
                                onChange={(v) => setFilters({ ...filters, from: v })}
                                slotProps={{ textField: { sx: dateFieldSx } }}
                            />
                            <span className="gps__dash">-</span>
                            <DatePicker
                                value={filters.to}
                                format="DD/MM/YYYY"
                                minDate={filters.from}
                                onChange={(v) => setFilters({ ...filters, to: v })}
                                slotProps={{ textField: { sx: dateFieldSx } }}
                            />
                        </div>
                    </div>

                    <div className="gps__actions">
                        <button type="button" className="gps__btn gps__btn--primary" onClick={handleApply}>
                            <Filter size={18} /> Apply
                        </button>
                        <button type="button" className="gps__btn gps__btn--outline" onClick={handleReset}>
                            <RotateCw size={18} /> Reset
                        </button>
                    </div>
                </div>

                {/* ---------- Summary table ---------- */}
                <div className="gps__table">
                    {rows.map((r) => (
                        <div key={r.label} className={`gps__row ${r.variant ? `gps__row--${r.variant}` : ''}`}>
                            <div className="gps__cell gps__cell--label" onClick={() => handleNavigation(r)}>{r.label}</div>
                            <div className="gps__cell gps__cell--value">{r.value}</div>
                        </div>
                    ))}
                </div>
            </div>
        </LocalizationProvider>
    )
}

export default GoldProductionSaleSummary