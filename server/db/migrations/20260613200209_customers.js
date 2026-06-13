/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.createTable('customers', (table) => {
    table.increments('id')
    table.string('name').notNullable()
    table.string('phone').notNullable()
    table.string('email').nullable()
    table.integer('total_stamps').notNullable().defaultTo(0)
  })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTable('customers')
}
