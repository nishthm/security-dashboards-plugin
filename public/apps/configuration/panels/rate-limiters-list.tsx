/*
 *   Copyright OpenSearch Contributors
 *
 *   Licensed under the Apache License, Version 2.0 (the "License").
 *   You may not use this file except in compliance with the License.
 *   A copy of the License is located at
 *
 *       http://www.apache.org/licenses/LICENSE-2.0
 *
 *   or in the "license" file accompanying this file. This file is distributed
 *   on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
 *   express or implied. See the License for the specific language governing
 *   permissions and limitations under the License.
 */

import React from 'react';
import {
  EuiPageHeader,
  EuiText,
  EuiTitle,
  EuiSpacer,
  EuiPageContent,
  EuiPageContentBody,
} from '@elastic/eui';
import { AppDependencies } from '../../types';

/**
 * Rate Limiters list panel — Phase A stub.
 *
 * Full implementation planned:
 *   - EuiInMemoryTable of listeners (name, type, allowed_tries, time_window_seconds,
 *     block_expiry_seconds, ignore_hosts count).
 *   - Search box, bulk-delete toolbar, row actions (Edit, Delete + confirm modal).
 *   - Empty state with "Create rate limiter" CTA.
 *   - Data via listRateLimiters() from utils/rate-limiter-utils.tsx.
 *
 * See design doc §7.8 (Phase A) and closes opensearch-project/security-dashboards-plugin#2070.
 */
export function RateLimitersList(_props: AppDependencies) {
  return (
    <>
      <EuiPageHeader>
        <EuiTitle size="l">
          <h1>Rate limiters</h1>
        </EuiTitle>
      </EuiPageHeader>
      <EuiPageContent>
        <EuiPageContentBody>
          <EuiText>
            <p>
              Rate limiters (also known as auth failure listeners) protect the cluster against
              brute-force and credential-stuffing attacks by blocking clients that fail
              authentication too many times in a configured window.
            </p>
            <EuiSpacer />
            <p>
              <em>Phase A UI coming soon — this scaffold verifies the tab, feature flag, and
              routing are wired end-to-end. The full list view (table, create form, edit form)
              lands in follow-up commits.</em>
            </p>
          </EuiText>
        </EuiPageContentBody>
      </EuiPageContent>
    </>
  );
}
