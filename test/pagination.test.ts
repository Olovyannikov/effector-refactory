import { allSettled, fork } from 'effector';
import { describe, expect, it } from 'vitest';
import { createPagination } from '../src';

describe('createPagination', () => {
  it('starts at page 1 with unknown total', () => {
    const pagination = createPagination();
    const scope = fork();

    expect(scope.getState(pagination.$page)).toBe(1);
    expect(scope.getState(pagination.$total)).toBe(null);
    expect(scope.getState(pagination.$totalPages)).toBe(null);
    expect(scope.getState(pagination.$canNext)).toBe(true);
    expect(scope.getState(pagination.$canPrev)).toBe(false);
  });

  it('navigates within known bounds', async () => {
    const pagination = createPagination({ pageSize: 10, total: 25 });
    const scope = fork();

    expect(scope.getState(pagination.$totalPages)).toBe(3);

    await allSettled(pagination.next, { scope });
    await allSettled(pagination.next, { scope });
    expect(scope.getState(pagination.$page)).toBe(3);
    expect(scope.getState(pagination.$canNext)).toBe(false);

    await allSettled(pagination.next, { scope });
    expect(scope.getState(pagination.$page)).toBe(3);

    await allSettled(pagination.prev, { scope });
    expect(scope.getState(pagination.$page)).toBe(2);
    expect(scope.getState(pagination.$canPrev)).toBe(true);
  });

  it('clamps setPage and ignores prev on the first page', async () => {
    const pagination = createPagination({ pageSize: 10, total: 30 });
    const scope = fork();

    await allSettled(pagination.setPage, { scope, params: 99 });
    expect(scope.getState(pagination.$page)).toBe(3);

    await allSettled(pagination.setPage, { scope, params: -5 });
    expect(scope.getState(pagination.$page)).toBe(1);

    await allSettled(pagination.prev, { scope });
    expect(scope.getState(pagination.$page)).toBe(1);
  });

  it('re-clamps the page when the total shrinks', async () => {
    const pagination = createPagination({ pageSize: 10, total: 50 });
    const scope = fork();

    await allSettled(pagination.setPage, { scope, params: 5 });
    expect(scope.getState(pagination.$page)).toBe(5);

    await allSettled(pagination.setTotal, { scope, params: 12 });
    expect(scope.getState(pagination.$totalPages)).toBe(2);
    expect(scope.getState(pagination.$page)).toBe(2);
  });

  it('re-clamps the page when the page size grows', async () => {
    const pagination = createPagination({ pageSize: 10, total: 100 });
    const scope = fork();

    await allSettled(pagination.setPage, { scope, params: 10 });
    await allSettled(pagination.setPageSize, { scope, params: 50 });

    expect(scope.getState(pagination.$totalPages)).toBe(2);
    expect(scope.getState(pagination.$page)).toBe(2);
  });

  it('resets to the initial page', async () => {
    const pagination = createPagination({ page: 2, pageSize: 10, total: 50 });
    const scope = fork();

    await allSettled(pagination.setPage, { scope, params: 5 });
    await allSettled(pagination.reset, { scope });
    expect(scope.getState(pagination.$page)).toBe(2);
  });

  it('exposes @@unitShape', () => {
    const pagination = createPagination();
    const shape = pagination['@@unitShape']();

    expect(shape.page).toBe(pagination.$page);
    expect(shape.canNext).toBe(pagination.$canNext);
    expect(shape.onNext).toBe(pagination.next);
    expect(shape.onSetTotal).toBe(pagination.setTotal);
  });
});
