import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

export interface GovernanceItem {
    id: string;
    title: string;
    pdfUrl: string;
}

export interface GovernanceSection {
    id: string;
    title: string;
    image: string;
    items: GovernanceItem[];
}

interface GovernanceData {
    sections: GovernanceSection[];
}

const dataPath = path.join(process.cwd(), 'src/db/governance.json');

const readData = (): GovernanceData => {
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
};

const writeData = (data: GovernanceData): void => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
};

// GET /api/governance — all sections
export const getAllSections = (_req: Request, res: Response): void => {
    try {
        const data = readData();
        res.json(data.sections);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read governance data' });
    }
};

// GET /api/governance/:sectionId — single section
export const getSection = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const section = data.sections.find(s => s.id === req.params.sectionId);
        if (!section) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }
        res.json(section);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read governance data' });
    }
};

// POST /api/governance/sections — create section
export const createSection = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const newSection: GovernanceSection = {
            id: String(Date.now()),
            title: req.body.title || 'قسم جديد',
            image: req.body.image || '/images/governance/default.jpg',
            items: [],
        };
        data.sections.push(newSection);
        writeData(data);
        res.status(201).json(newSection);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create section' });
    }
};

// PUT /api/governance/sections/:id — update section
export const updateSection = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const index = data.sections.findIndex(s => s.id === req.params.id);
        if (index === -1) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }
        data.sections[index] = {
            ...data.sections[index],
            title: req.body.title ?? data.sections[index].title,
            image: req.body.image ?? data.sections[index].image,
        };
        writeData(data);
        res.json(data.sections[index]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update section' });
    }
};

// DELETE /api/governance/sections/:id — delete section
export const deleteSection = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const index = data.sections.findIndex(s => s.id === req.params.id);
        if (index === -1) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }
        data.sections.splice(index, 1);
        writeData(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete section' });
    }
};

// POST /api/governance/sections/:sectionId/items — add item
export const createItem = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const section = data.sections.find(s => s.id === req.params.sectionId);
        if (!section) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }
        const newItem: GovernanceItem = {
            id: String(Date.now()),
            title: req.body.title || 'عنصر جديد',
            pdfUrl: req.body.pdfUrl || '',
        };
        section.items.push(newItem);
        writeData(data);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create item' });
    }
};

// PUT /api/governance/sections/:sectionId/items/:itemId — update item
export const updateItem = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const section = data.sections.find(s => s.id === req.params.sectionId);
        if (!section) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }
        const itemIndex = section.items.findIndex(i => i.id === req.params.itemId);
        if (itemIndex === -1) {
            res.status(404).json({ error: 'Item not found' });
            return;
        }
        section.items[itemIndex] = {
            ...section.items[itemIndex],
            title: req.body.title ?? section.items[itemIndex].title,
            pdfUrl: req.body.pdfUrl ?? section.items[itemIndex].pdfUrl,
        };
        writeData(data);
        res.json(section.items[itemIndex]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update item' });
    }
};

// DELETE /api/governance/sections/:sectionId/items/:itemId — delete item
export const deleteItem = (req: Request, res: Response): void => {
    try {
        const data = readData();
        const section = data.sections.find(s => s.id === req.params.sectionId);
        if (!section) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }
        const itemIndex = section.items.findIndex(i => i.id === req.params.itemId);
        if (itemIndex === -1) {
            res.status(404).json({ error: 'Item not found' });
            return;
        }
        section.items.splice(itemIndex, 1);
        writeData(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete item' });
    }
};

// POST /api/governance/upload — upload PDF
export const uploadPdf = (req: Request, res: Response): void => {
    try {
        if (!req.file) {
            res.status(400).json({ error: 'No file uploaded' });
            return;
        }
        const fileUrl = `/files/governance/${req.file.filename}`;
        res.json({ url: fileUrl });
    } catch (error) {
        res.status(500).json({ error: 'Failed to upload file' });
    }
};
