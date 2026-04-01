import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { LandingContent } from '../types';

const contentPath = path.join(process.cwd(), 'src/db/content.json');

const readContent = (): LandingContent => {
    const data = fs.readFileSync(contentPath, 'utf-8');
    return JSON.parse(data);
};

const writeContent = (content: LandingContent): void => {
    fs.writeFileSync(contentPath, JSON.stringify(content, null, 2), 'utf-8');
};

export const getAllContent = (req: Request, res: Response): void => {
    try {
        const content = readContent();
        res.json(content);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read content' });
    }
};

export const getSection = (req: Request, res: Response): void => {
    try {
        const section = req.params.section as keyof LandingContent;
        const content = readContent();

        if (!(section in content)) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }

        res.json(content[section]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read content' });
    }
};

export const updateSection = (req: Request, res: Response): void => {
    try {
        const section = req.params.section as keyof LandingContent;
        const content = readContent();

        if (!(section in content)) {
            res.status(404).json({ error: 'Section not found' });
            return;
        }

        (content as unknown as Record<string, unknown>)[section] = req.body;
        writeContent(content);

        res.json({ success: true, data: content[section] });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update content' });
    }
};

export const updateAllContent = (req: Request, res: Response): void => {
    try {
        const newContent = req.body as LandingContent;
        writeContent(newContent);
        res.json({ success: true, data: newContent });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update content' });
    }
};
