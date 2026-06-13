/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('customers').del()
  await knex('customers').insert([
    {
      name: 'Alice Tran',
      phone: '021 111 1111',
      email: 'alice@email.com',
      total_stamps: 0,
    },
    { name: 'Ben Nguyen', phone: '021 222 2222', email: null, total_stamps: 3 },
    {
      name: 'Chloe Park',
      phone: '021 333 3333',
      email: 'chloe@email.com',
      total_stamps: 5,
    },
    { name: 'David Kim', phone: '021 444 4444', email: null, total_stamps: 9 },
    {
      name: 'Emma Singh',
      phone: '021 555 5555',
      email: 'emma@email.com',
      total_stamps: 10,
    },
    {
      name: 'Finn Moore',
      phone: '021 666 6666',
      email: null,
      total_stamps: 17,
    },
  ])
}
