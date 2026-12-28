# `pinpointsmsvoicev2AccountDefaultProtectConfiguration` Submodule <a name="`pinpointsmsvoicev2AccountDefaultProtectConfiguration` Submodule" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### Pinpointsmsvoicev2AccountDefaultProtectConfiguration <a name="Pinpointsmsvoicev2AccountDefaultProtectConfiguration" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/pinpointsmsvoicev2_account_default_protect_configuration | aws_pinpointsmsvoicev2_account_default_protect_configuration}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer"></a>

```typescript
import { pinpointsmsvoicev2AccountDefaultProtectConfiguration } from '@cdktn/provider-aws'

new pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration(scope: Construct, id: string, config: Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig">Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig">Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.resetRegion">resetRegion</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetRegion` <a name="resetRegion" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.resetRegion"></a>

```typescript
public resetRegion(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a Pinpointsmsvoicev2AccountDefaultProtectConfiguration resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isConstruct"></a>

```typescript
import { pinpointsmsvoicev2AccountDefaultProtectConfiguration } from '@cdktn/provider-aws'

pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isConstruct(x: any)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformElement"></a>

```typescript
import { pinpointsmsvoicev2AccountDefaultProtectConfiguration } from '@cdktn/provider-aws'

pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformResource"></a>

```typescript
import { pinpointsmsvoicev2AccountDefaultProtectConfiguration } from '@cdktn/provider-aws'

pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport"></a>

```typescript
import { pinpointsmsvoicev2AccountDefaultProtectConfiguration } from '@cdktn/provider-aws'

pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a Pinpointsmsvoicev2AccountDefaultProtectConfiguration resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the Pinpointsmsvoicev2AccountDefaultProtectConfiguration to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing Pinpointsmsvoicev2AccountDefaultProtectConfiguration that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/pinpointsmsvoicev2_account_default_protect_configuration#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the Pinpointsmsvoicev2AccountDefaultProtectConfiguration to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.protectConfigurationIdInput">protectConfigurationIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.regionInput">regionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.protectConfigurationId">protectConfigurationId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.region">region</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `protectConfigurationIdInput`<sup>Optional</sup> <a name="protectConfigurationIdInput" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.protectConfigurationIdInput"></a>

```typescript
public readonly protectConfigurationIdInput: string;
```

- *Type:* string

---

##### `regionInput`<sup>Optional</sup> <a name="regionInput" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.regionInput"></a>

```typescript
public readonly regionInput: string;
```

- *Type:* string

---

##### `protectConfigurationId`<sup>Required</sup> <a name="protectConfigurationId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.protectConfigurationId"></a>

```typescript
public readonly protectConfigurationId: string;
```

- *Type:* string

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfiguration.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig <a name="Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.Initializer"></a>

```typescript
import { pinpointsmsvoicev2AccountDefaultProtectConfiguration } from '@cdktn/provider-aws'

const pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig: pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.protectConfigurationId">protectConfigurationId</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/pinpointsmsvoicev2_account_default_protect_configuration#protect_configuration_id \| Pinpointsmsvoicev2AccountDefaultProtectConfiguration#protect_configuration_id}. |
| <code><a href="#@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.region">region</a></code> | <code>string</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `protectConfigurationId`<sup>Required</sup> <a name="protectConfigurationId" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.protectConfigurationId"></a>

```typescript
public readonly protectConfigurationId: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/pinpointsmsvoicev2_account_default_protect_configuration#protect_configuration_id | Pinpointsmsvoicev2AccountDefaultProtectConfiguration#protect_configuration_id}.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.pinpointsmsvoicev2AccountDefaultProtectConfiguration.Pinpointsmsvoicev2AccountDefaultProtectConfigurationConfig.property.region"></a>

```typescript
public readonly region: string;
```

- *Type:* string

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/pinpointsmsvoicev2_account_default_protect_configuration#region | Pinpointsmsvoicev2AccountDefaultProtectConfiguration#region}

---



