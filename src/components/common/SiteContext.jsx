'use client';
import { createContext, useContext } from 'react';
import { siteDefaults } from '@/lib/siteConfig';

const Ctx = createContext(siteDefaults);
export const SiteProvider = ({ value, children }) => <Ctx.Provider value={value}>{children}</Ctx.Provider>;
export const useSite = () => useContext(Ctx);
