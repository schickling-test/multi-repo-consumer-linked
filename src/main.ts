/**
 * Mode B consumer - uses @test/utils via linked submodule
 * Allows simultaneous development of both repos
 */
import { Effect } from 'effect'
import { add, greet } from '@test/utils'

const program = Effect.gen(function* () {
  yield* greet('Linked World')
  const result = yield* add(10, 20)
  yield* Effect.log(`Result: ${result}`)

  // Can modify @test/utils directly and see changes immediately
  yield* Effect.log('Changes to submodules/shared-utils reflect immediately!')
})

Effect.runPromise(program)
