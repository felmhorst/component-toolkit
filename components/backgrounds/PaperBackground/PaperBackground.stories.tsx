import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import {PaperBackground} from './PaperBackground';

const meta = {
    title: 'Backgrounds/PaperBackground',
    component: PaperBackground,
    parameters: {
        layout: 'fullscreen',
    },
    args: {
        style: {minHeight: "600px"},
        paperColor: '#FFFCF6',
        stainColor: '#E6DFD1'
    },
    tags: ['autodocs'],
} satisfies Meta<typeof PaperBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};