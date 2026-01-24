'use client';
import { useEffect, useRef } from 'react';
import { trackEvent } from '../lib/analytics';
import { AnalyticsEvent } from '../lib/analytics/events';
import { AnalyticsCategory } from '../lib/analytics/categories';

export function useTimeOnPage(category: AnalyticsCategory, label: string) {
	const sent30 = useRef(false);
	const sent60 = useRef(false);

	useEffect(() => {
		const start = Date.now();

		const interval = setInterval(() => {
			const seconds = (Date.now() - start) / 1000;

			if (seconds >= 30 && !sent30.current) {
				sent30.current = true;
				trackEvent(AnalyticsEvent.TIME_30S, category, label);
			}

			if (seconds >= 60 && !sent60.current) {
				sent60.current = true;
				trackEvent(AnalyticsEvent.TIME_60S, category, label);
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [category, label]);
}
