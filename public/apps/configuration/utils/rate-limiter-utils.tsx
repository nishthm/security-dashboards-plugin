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

import { HttpStart } from '../../../../../../src/core/public';
import { API_ENDPOINT_AUTHFAILURELISTENERS } from '../constants';
import {
  AuthFailureListener,
  AuthFailureListenerListItem,
  DataObject,
  ObjectsMessage,
} from '../types';
import { createRequestContextWithDataSourceId } from './request-utils';

/**
 * Fetches all auth failure listeners configured on the target cluster.
 * Response is transformed from the security plugin's `{ name: config }` map into a flat list
 * suitable for `EuiInMemoryTable`.
 */
export async function listRateLimiters(
  http: HttpStart,
  dataSourceId: string
): Promise<AuthFailureListenerListItem[]> {
  const rawResponse = await createRequestContextWithDataSourceId(
    dataSourceId
  ).httpGet<ObjectsMessage<AuthFailureListener> | DataObject<AuthFailureListener>>({
    http,
    url: API_ENDPOINT_AUTHFAILURELISTENERS,
  });

  // The generic /api/v1/configuration/{resourceName} route wraps the security backend response
  // as { total, data: { name: config, ... } }. Guard for either shape defensively.
  const dataMap: DataObject<AuthFailureListener> =
    (rawResponse as ObjectsMessage<AuthFailureListener>).data ??
    (rawResponse as DataObject<AuthFailureListener>);

  return Object.entries(dataMap).map(([name, config]) => ({ name, ...config }));
}

/**
 * Fetches a single auth failure listener by name.
 */
export async function getRateLimiter(
  http: HttpStart,
  name: string,
  dataSourceId: string
): Promise<AuthFailureListenerListItem> {
  const rawResponse = await createRequestContextWithDataSourceId(
    dataSourceId
  ).httpGet<DataObject<AuthFailureListener>>({
    http,
    url: `${API_ENDPOINT_AUTHFAILURELISTENERS}/${encodeURIComponent(name)}`,
  });

  const config = rawResponse[name];
  if (!config) {
    throw new Error(`Auth failure listener '${name}' not found in response.`);
  }
  return { name, ...config };
}

/**
 * Creates or updates an auth failure listener. The security plugin's PUT endpoint has
 * upsert semantics — same call used for both create and edit.
 */
export async function updateRateLimiter(
  http: HttpStart,
  name: string,
  config: AuthFailureListener,
  dataSourceId: string
): Promise<void> {
  await createRequestContextWithDataSourceId(dataSourceId).httpPost({
    http,
    url: `${API_ENDPOINT_AUTHFAILURELISTENERS}/${encodeURIComponent(name)}`,
    body: config,
  });
}

/**
 * Deletes an auth failure listener. No-op on the server if the listener doesn't exist.
 */
export async function deleteRateLimiter(
  http: HttpStart,
  name: string,
  dataSourceId: string
): Promise<void> {
  await createRequestContextWithDataSourceId(dataSourceId).httpDelete({
    http,
    url: `${API_ENDPOINT_AUTHFAILURELISTENERS}/${encodeURIComponent(name)}`,
  });
}

/**
 * Bulk delete for use with the list-view's bulk-actions toolbar.
 */
export async function requestDeleteRateLimiters(
  http: HttpStart,
  names: string[],
  dataSourceId: string
): Promise<void> {
  for (const name of names) {
    await deleteRateLimiter(http, name, dataSourceId);
  }
}
