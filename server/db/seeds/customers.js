/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('customers').del()
  await knex('customers').insert([
    // Phone number is normalised on read and write, so seed must not have space

    {
      name: 'Alice Tran',
      phone: '0211111111',
      email: 'alice@email.com',
      total_stamps: 0,
    },
    { name: 'Ben Nguyen', phone: '0212222222', email: null, total_stamps: 3 },
    {
      name: 'Chloe Park',
      phone: '0213333333',
      email: 'chloe@email.com',
      total_stamps: 5,
    },
    { name: 'David Kim', phone: '0214444444', email: null, total_stamps: 9 },
    {
      name: 'Emma Singh',
      phone: '0215555555',
      email: 'emma@email.com',
      total_stamps: 10,
    },
    {
      name: 'Finn Moore',
      phone: '0216666666',
      email: null,
      total_stamps: 17,
    },
  ])
}
